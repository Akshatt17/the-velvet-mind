import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import CrisisBox from "@/components/CrisisBox";
import { EMERGENCY, TELE_MANAS } from "@/data/helplines";
import ScoringDialog from "./ScoringDialog";
import { 
  CheckCircle, 
  Lock, 
  BookOpen, 
  Eye, 
  Wrench, 
  AlertTriangle, 
  Heart 
} from "lucide-react";
import { AssessmentConfig, ScoreInterpretation } from "@/types/assessment";

interface ResultsScreenProps {
  config: AssessmentConfig;
  totalScore: number;
  displayMax: number;
  scoreInterpretation: ScoreInterpretation;
  showCrisisResources: boolean;
  showQuestion9Warning?: boolean; // For PHQ-9 specific warning
  onRetake: () => void;
}

const ResultsScreen = ({
  config,
  totalScore,
  displayMax,
  scoreInterpretation,
  showCrisisResources,
  showQuestion9Warning = false,
  onRetake,
}: ResultsScreenProps) => {
  const navigate = useNavigate();

  return (
    <div className="text-center">
      <div className="w-20 h-20 bg-sage/25 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10 text-forest" />
      </div>

      <h1 className="font-serif text-3xl font-bold text-primary mb-2">
        Your Results
      </h1>
      <p className="text-foreground/75 mb-8">
        <Lock className="w-4 h-4 inline mr-1" />
        Your responses are private. They are not saved or sent anywhere.
      </p>

      {/* Score display */}
      <div className="glass-panel p-6 mb-6">
        <div className="text-center mb-4">
          <div className="text-5xl font-bold text-primary mb-2">
            {scoreInterpretation.scoreDisplayValue ?? totalScore}
          </div>
          <div className="text-sm text-foreground/70">
            {scoreInterpretation.scoreDisplaySubtitle ?? `out of ${displayMax}`}
          </div>
        </div>
        <div className="border-t border-border pt-4">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-3">
            <span className="font-semibold text-primary">{scoreInterpretation.title}</span>
          </div>
          <p className="text-foreground/80">{scoreInterpretation.description}</p>
        </div>
      </div>

      {/* Reflection */}
      <div className="glass-panel p-6 mb-6 text-left">
        <h2 className="font-semibold text-foreground mb-2 flex items-center gap-2">
          <Heart className="w-5 h-5 text-forest" />
          Reflection
        </h2>
        <p className="text-foreground/80 italic">{scoreInterpretation.reflection}</p>
      </div>

      {/* Question 9 Warning (PHQ-9 specific) */}
      {showQuestion9Warning && (
        <div className="bg-destructive/10 border border-destructive/30 rounded-2xl p-6 mb-6 text-left">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold text-foreground mb-2">Important Notice About Question 9</h2>
              <p className="text-sm text-foreground/75">
                You indicated experiencing thoughts about harming yourself. Regardless of your total score, 
                please seek help immediately. <strong>Your safety matters more than any number.</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Crisis resources if needed */}
      {showCrisisResources && (
        <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-6 text-left mb-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold text-foreground mb-2">{config.crisis.title}</h2>
              <p className="text-sm text-foreground/80 mb-3">
                {config.crisis.message}
              </p>
              <div className="space-y-2 text-sm">
                <a href={TELE_MANAS.href} className="block text-primary font-medium hover:underline">
                  {TELE_MANAS.label} (free, 24/7)
                </a>
                <a href={EMERGENCY.href} className="block text-primary font-medium hover:underline">
                  In immediate danger: call 112
                </a>
                <Link to="/crisis" className="block text-primary font-medium hover:underline">
                  View All Crisis Resources
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gentle Reminder - shown in ALL results */}
      <div className="glass-panel border-primary/20 p-6 mb-6 text-left">
        <h2 className="font-semibold text-foreground mb-2">A Gentle Reminder</h2>
        <p className="text-foreground/80">
          {config.gentleReminder}
        </p>
      </div>

      {/* Suggested Resources */}
      <div className="glass-panel p-6 mb-8 text-left">
        <h2 className="font-semibold text-foreground mb-4">You May Find These Helpful</h2>
        <div className="grid gap-3">
          <Link 
            to="/articles" 
            className="flex items-center gap-3 p-3 bg-card/50 rounded-xl hover:bg-primary/10 transition-colors"
          >
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="text-foreground">Explore related articles</span>
          </Link>
          <Link 
            to="/gallery" 
            className="flex items-center gap-3 p-3 bg-card/50 rounded-xl hover:bg-primary/10 transition-colors"
          >
            <Eye className="w-5 h-5 text-primary" />
            <span className="text-foreground">Browse the gallery</span>
          </Link>
          <Link 
            to="/tools" 
            className="flex items-center gap-3 p-3 bg-card/50 rounded-xl hover:bg-primary/10 transition-colors"
          >
            <Wrench className="w-5 h-5 text-primary" />
            <span className="text-foreground">Try other self-reflection tools</span>
          </Link>
        </div>
      </div>

      {/* Scoring Guide Link */}
      <div className="flex justify-center mb-6">
        <ScoringDialog config={config} />
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
        <Button variant="outline" onClick={onRetake}>
          Take Again
        </Button>
        <Button variant="hero" onClick={() => navigate("/tools")}>
          Explore Other Tools
        </Button>
      </div>

      <CrisisBox />
    </div>
  );
};

export default ResultsScreen;
