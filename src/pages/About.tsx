import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Sparkles, Eye, GraduationCap, Award, Briefcase } from "lucide-react";
import { drNiharika } from "@/lib/founder-image";
const About = () => {
  return <PageLayout>
      {/* Hero Section */}
      <section>
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-4xl mx-auto">
            <div className="radial-tint text-center py-6 animate-fade-in-up">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary leading-tight text-balance mb-8">
                About The Velvet Mind
              </h1>
            </div>
            <div className="glass-panel p-8 sm:p-10 space-y-6 text-lg text-foreground/85 leading-relaxed animate-fade-in-up" style={{
            animationDelay: "0.1s"
          }}>
              <p className="text-xl font-medium text-foreground">
                Not every struggle is "just a bad phase", and not every question about your mind should be a guessing game.
              </p>
              <p>
                The Velvet Mind is here to make psychiatry and mental health disorders easier to understand—and less scary to talk about. Whether you are curious about how the brain works, trying to make sense of a diagnosis, or just wondering if what you are feeling is normal, this is a grounded, evidence-based, everyday place to understand your mind a little better.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="radial-tint text-center mb-14 py-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">
              Our Philosophy
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left - Text Content */}
            <div className="glass-panel p-8 space-y-6 text-lg text-foreground/85 leading-relaxed">
              <p className="text-xl font-medium text-foreground">
                Good mental health is not the absence of bad days—it's having steady ground to stand on when they show up.
              </p>
              <p>
                Sometimes the right support is medication, sometimes it's therapy or a shift in routine, and often it's both working together. Getting clear answers early is always easier than pushing through in silence.
              </p>
              <p>
                Sustainable change happens calmly, over time—not overnight.
              </p>
            </div>

            {/* Right - Belief Cards */}
            <div className="glass-panel p-8 lg:p-10">
              <span className="text-xs font-semibold tracking-wider text-forest uppercase">
                What We Believe
              </span>
              <p className="text-lg text-foreground mt-4 mb-6">
                We believe that:
              </p>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-lg text-foreground/85 pt-1.5">Naming what you feel lightens its weight</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Heart className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-lg text-foreground/85 pt-1.5">Kindness beats self-criticism</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Eye className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-lg text-foreground/85 pt-1.5">Asking for help is a practical step, not a failure</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="radial-tint text-center mb-14 py-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">
              Our Mission
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[{
            title: "Clinical Literacy",
            description: "To explain mental health conditions in plain, everyday language—without fear, shame, or gatekeeping."
          }, {
            title: "Early Recognition",
            description: "To help individuals spot early signs and patterns, separate myths from symptoms, and decide when professional support is required."
          }, {
            title: "Clinical Warmth",
            description: "To hold evidence-based care and genuine warmth together, so seeking help feels logical rather than daunting."
          }].map((item, index) => <div key={item.title} className="glass-panel glass-panel-hover p-8" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                <div className="w-12 h-12 bg-sage/25 rounded-xl flex items-center justify-center mb-5">
                  <div className="w-3 h-3 bg-forest rounded-full" />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-foreground/80 leading-relaxed">
                  {item.description}
                </p>
              </div>)}
          </div>
        </div>
      </section>

      {/* Meet the Founder Section */}
      <section className="section-padding">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="radial-tint text-center mb-14 py-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">
              Meet the Founder
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left - Photo */}
            <div className="relative animate-scale-in">
              <div className="glass-panel overflow-hidden p-2">
                <img {...drNiharika} sizes="(min-width: 1024px) 50vw, 100vw" alt="Dr. Niharika Bhaskar" className="w-full h-auto object-cover aspect-[4/5] rounded-xl" />
              </div>
            </div>

            {/* Right - Credentials */}
            <div className="space-y-6">
              <div className="radial-tint py-3">
                <h3 className="font-serif text-3xl font-bold text-primary mt-2">
                  Dr. Niharika Bhaskar
                </h3>
                <p className="text-lg text-foreground/80 mt-1">
                  Psychiatrist & Mental Health Advocate
                </p>
              </div>

              <div className="space-y-4">
                <div className="glass-panel flex items-start gap-4 p-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Education</h4>
                    <p className="text-foreground/75 text-sm">MBBS, MD Psychiatry</p>
                  </div>
                </div>

                <div className="glass-panel flex items-start gap-4 p-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Specialization</h4>
                    <p className="text-foreground/75 text-sm">Anxiety, Depression, Schizophrenia, Addiction, Stress Management, Emotional Well-being and other psychiatric disorders</p>
                  </div>
                </div>

                <div className="glass-panel flex items-start gap-4 p-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Approach</h4>
                    <p className="text-foreground/75 text-sm">Compassionate, evidence-based care with focus on holistic mental wellness</p>
                  </div>
                </div>
              </div>

              <p className="text-foreground/80 leading-relaxed">
                With years of clinical experience and a deep commitment to destigmatizing mental health, Dr. Niharika created The Velvet Mind to extend support beyond the consultation room.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="radial-tint text-center mb-14 py-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">
              Our Story
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="glass-panel p-8 lg:p-12">
              <div className="prose prose-lg max-w-none text-foreground/85 space-y-6">
                <p className="text-xl text-foreground font-medium leading-relaxed">
                  The Velvet Mind grew from something I kept witnessing again and again—people struggling to find words for what they were feeling inside.
                </p>
                <p>
                  In real clinical practice, I kept seeing the gap between a textbook label and a human life. Long before someone is ready to talk about diagnoses or treatment plans, they're usually sitting with quieter questions: Is this actually a disorder, or am I overreacting? Why does my brain feel this loud? Too often, the only places with answers are either cold medical pages or endless comment sections.
                </p>
                <p>
                  Most people don't arrive wanting a lecture; they arrive wanting to know whether what's happening in their head is common, treatable, or worth bringing to a doctor.
                </p>
                <p>
                  So I built a space that skips the theatrics—honest framing for disorders, realistic expectations for care, and room to breathe.
                </p>

                {/* Pull Quote */}
                <blockquote className="border-l-4 border-primary pl-6 my-8 py-2">
                  <p className="text-xl font-serif text-primary italic">
                    "I created The Velvet Mind with the hope that you feel a little less afraid of your own mind."
                  </p>
                </blockquote>

                <p>
                  If you walk away feeling slightly more grounded, it's doing its job.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="radial-tint max-w-3xl mx-auto text-center py-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">
              Begin Your Journey
            </h2>
            <p className="text-lg text-foreground/80 mb-10 max-w-xl mx-auto leading-relaxed">
              Explore our collection of articles, tools, and resources designed to support your growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/articles">
                <Button variant="hero" size="xl">
                  Read Articles
                </Button>
              </Link>
              <Link to="/tools">
                <Button variant="sage" size="xl">
                  Explore Tools
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>;
};
export default About;
