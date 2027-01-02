import { useState, useMemo, useRef, useLayoutEffect } from "react";
import { useParams, Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

// Assessment components and utilities
import { IntroScreen, QuizScreen, ResultsScreen } from "@/components/assessment";
import {
  getAssessment,
  hasAssessment,
  getAssessmentResult
} from "@/data/assessments";
import type { AssessmentConfig } from "@/types/assessment";

type Screen = "intro" | "quiz" | "results";

const ToolAssessment = () => {
  const { toolId } = useParams<{ toolId: string }>();

  // Get the assessment configuration
  const config = toolId ? getAssessment(toolId) : undefined;

  // Tool not found or not supported. Guarding here (before AssessmentFlow's
  // hooks ever mount) keeps the hook order unconditional; keying by toolId
  // resets the flow's state when switching between tools.
  if (!toolId || !hasAssessment(toolId) || !config) {
    return (
      <PageLayout>
        <div className="section-padding text-center">
          <h1 className="font-serif text-3xl font-bold text-primary mb-4">
            Tool Not Found
          </h1>
          <p className="text-foreground/80 mb-8">
            {toolId && !hasAssessment(toolId)
              ? "This assessment is coming soon."
              : "The assessment you're looking for doesn't exist."
            }
          </p>
          <Link to="/tools">
            <Button variant="hero">Back to Tools</Button>
          </Link>
        </div>
      </PageLayout>
    );
  }

  return <AssessmentFlow key={toolId} config={config} />;
};

interface AssessmentFlowProps {
  config: AssessmentConfig;
}

const AssessmentFlow = ({ config }: AssessmentFlowProps) => {
  // State
  const [screen, setScreen] = useState<Screen>("intro");
  const [answers, setAnswers] = useState<Record<number, number>>({});

  // Get assessment result (handles standard and custom scoring like MDQ)
  const assessmentResult = useMemo(() => {
    return getAssessmentResult(answers, config);
  }, [answers, config]);

  const { totalScore, displayMax, interpretation: scoreInterpretation, showCrisis: showCrisisResources } = assessmentResult;

  // Check if all questions are answered
  const allQuestionsAnswered = useMemo(() => {
    return Object.keys(answers).length === config.questionCount;
  }, [answers, config.questionCount]);

  // Check if question 9 was flagged (for PHQ-9)
  const question9Flagged = useMemo(() => {
    if (config.crisis.flaggedQuestionIndex === undefined) return false;
    const flaggedAnswer = answers[config.crisis.flaggedQuestionIndex];
    return flaggedAnswer !== undefined && flaggedAnswer > 0;
  }, [answers, config.crisis.flaggedQuestionIndex]);

  // Each step starts at its top. Without this, results opened at the bottom,
  // below the score and any crisis notice.
  const content = useRef<HTMLDivElement>(null);
  const shownScreen = useRef<Screen>(screen);
  useLayoutEffect(() => {
    if (shownScreen.current === screen) return;
    shownScreen.current = screen;
    window.scrollTo({ top: 0, behavior: "instant" });
    content.current?.focus({ preventScroll: true });
  }, [screen]);

  // Handlers
  const handleStart = () => setScreen("quiz");

  const handleSelect = (questionIndex: number, value: number) => {
    setAnswers((prev) => ({ ...prev, [questionIndex]: value }));
  };

  const handleSubmit = () => {
    if (allQuestionsAnswered) {
      setScreen("results");
    }
  };

  const handleBack = () => setScreen("intro");

  const handleRetake = () => {
    setAnswers({});
    setScreen("intro");
  };

  return (
    <PageLayout>
      <section className="section-padding min-h-[70vh]">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div ref={content} tabIndex={-1} className="max-w-3xl mx-auto focus:outline-none">
            {/* Back Link */}
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Tools
            </Link>

            {/* Intro Screen */}
            {screen === "intro" && (
              <IntroScreen config={config} onStart={handleStart} />
            )}

            {/* Quiz Screen */}
            {screen === "quiz" && (
              <QuizScreen
                config={config}
                answers={answers}
                onSelect={handleSelect}
                onSubmit={handleSubmit}
                onBack={handleBack}
                allQuestionsAnswered={allQuestionsAnswered}
              />
            )}

            {/* Results Screen */}
            {screen === "results" && (
              <ResultsScreen
                config={config}
                totalScore={totalScore}
                displayMax={displayMax}
                scoreInterpretation={scoreInterpretation}
                showCrisisResources={showCrisisResources}
                showQuestion9Warning={question9Flagged}
                onRetake={handleRetake}
              />
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ToolAssessment;
