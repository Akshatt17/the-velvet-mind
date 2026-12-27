import PageLayout from "@/components/PageLayout";
import { EMERGENCY, HELPLINE_DIRECTORY, TELE_MANAS } from "@/data/helplines";
import { Phone, Globe, AlertTriangle } from "lucide-react";

const Crisis = () => (
  <PageLayout>
    {/* Hero Section */}
    <section className="py-16">
      <div className="container-custom radial-tint px-4 py-6 sm:px-6 lg:px-8 text-center">
        <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-8 h-8 text-destructive" />
        </div>
        <h1 className="font-serif text-4xl lg:text-5xl font-bold text-primary mb-4">
          Crisis Resources
        </h1>
        <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
          If you or someone you know is in crisis, please reach out for help. You are not alone.
        </p>
      </div>
    </section>

    {/* Emergency Contact Section */}
    <section className="section-padding">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Immediate Help Banner */}
          <div className="bg-destructive/10 border-2 border-destructive/30 rounded-2xl p-8 mb-8 text-center">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
              Need Immediate Help?
            </h2>
            <p className="text-foreground/80 mb-6">
              If you are in immediate danger or experiencing a medical emergency, please call 112 in India, or your local emergency number elsewhere.
            </p>
            <a
              href={EMERGENCY.href}
              className="inline-flex items-center gap-2 bg-destructive text-destructive-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:bg-destructive/90 transition-colors"
            >
              <Phone className="w-6 h-6" />
              {EMERGENCY.label}
            </a>
          </div>

          {/* Crisis Hotlines */}
          <div className="space-y-6 mb-8">
            <h2 className="font-serif text-2xl font-bold text-primary mb-6">
              Crisis Hotlines
            </h2>

            <div className="glass-panel p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-lg mb-1">
                    {TELE_MANAS.name} (India)
                  </h3>
                  <p className="text-foreground/75 text-sm mb-3">
                    India's national mental health helpline. Free, 24/7, in English and many Indian languages.
                  </p>
                  <a href={TELE_MANAS.href} className="text-primary font-medium hover:underline">
                    Call 14416
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-lg mb-1">
                    Find A Helpline (Worldwide)
                  </h3>
                  <p className="text-foreground/75 text-sm mb-3">
                    Free helplines listed by country and topic.
                  </p>
                  <a 
                    href={HELPLINE_DIRECTORY}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary font-medium hover:underline"
                  >
                    Visit Website →
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Additional Resources */}
          <div className="glass-panel p-8">
            <h2 className="font-serif text-2xl font-bold text-primary mb-6">
              If You Are in the US
            </h2>
            <div className="space-y-4 text-foreground/80">
              <p>
                <strong>988 Suicide & Crisis Lifeline:</strong> Call or text 988
              </p>
              <p>
                <strong>Emergency services:</strong> Call 911
              </p>
            </div>
          </div>

          {/* Supportive Message */}
          <div className="text-center glass-panel mt-8 p-6">
            <p className="text-lg text-foreground italic">
              "You matter. Your life matters. Please reach out for help."
            </p>
          </div>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Crisis;