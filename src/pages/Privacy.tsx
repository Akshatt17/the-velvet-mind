import PageLayout from "@/components/PageLayout";
import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

const Privacy = () => (
  <PageLayout>
    {/* Hero Section */}
    <section className="py-16">
      <div className="container-custom radial-tint px-4 py-6 sm:px-6 lg:px-8 text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Shield className="w-8 h-8 text-primary" />
        </div>
        <h1 className="font-serif text-4xl lg:text-5xl font-bold text-primary mb-4">
          Privacy Policy
        </h1>
        <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
          Your privacy matters to us. Learn how we collect, use, and protect your information.
        </p>
      </div>
    </section>

    {/* Privacy Content */}
    <section className="section-padding">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-8">
            <div className="glass-panel p-6">
              <h2 className="font-serif text-2xl font-bold text-primary mb-4">
                Information We Collect
              </h2>
              <div className="prose prose-lg max-w-none text-foreground/80">
                <p>
                  We collect only what you choose to send us through the contact form: your name, your email address and your message. Please don't include medical details.
                </p>
              </div>
            </div>

            <div className="glass-panel p-6">
              <h2 className="font-serif text-2xl font-bold text-primary mb-4">
                Self-Assessments
              </h2>
              <div className="prose prose-lg max-w-none text-foreground/80">
                <p>
                  Your answers and results stay in your browser while the page is open. They are not saved, and they are not sent to us or anyone else. Closing or refreshing the page clears them.
                </p>
              </div>
            </div>

            <div className="glass-panel p-6">
              <h2 className="font-serif text-2xl font-bold text-primary mb-4">
                How We Use Your Information
              </h2>
              <div className="prose prose-lg max-w-none text-foreground/80">
                <p>
                  We use your message and contact details only to reply to you. We don't sell them, use them for advertising or add you to a mailing list.
                </p>
              </div>
            </div>

            <div className="glass-panel p-6">
              <h2 className="font-serif text-2xl font-bold text-primary mb-4">
                Services We Rely On
              </h2>
              <div className="prose prose-lg max-w-none text-foreground/80">
                <p>
                  A few companies help run this site and handle some data as they do:
                </p>
                <ul className="space-y-2">
                  <li>GitHub hosts the site and may log visitors' IP addresses for security</li>
                  <li>Google delivers contact form messages to our mailbox</li>
                  <li>Google Fonts supplies the site's lettering, so your browser contacts Google when a page loads</li>
                </ul>
              </div>
            </div>

            <div className="glass-panel p-6">
              <h2 className="font-serif text-2xl font-bold text-primary mb-4">
                Cookies and Analytics
              </h2>
              <div className="prose prose-lg max-w-none text-foreground/80">
                <p>
                  We don't set cookies, run analytics or track you across other websites.
                </p>
              </div>
            </div>

            <div className="glass-panel p-6">
              <h2 className="font-serif text-2xl font-bold text-primary mb-4">
                Security
              </h2>
              <div className="prose prose-lg max-w-none text-foreground/80">
                <p>
                  Contact form messages are encrypted on their way to Google. Email is not end-to-end encrypted, so please keep sensitive details for a private consultation.
                </p>
              </div>
            </div>

            <div className="glass-panel p-6">
              <h2 className="font-serif text-2xl font-bold text-primary mb-4">
                Your Rights
              </h2>
              <div className="prose prose-lg max-w-none text-foreground/80">
                <p>
                  You can ask us at any time to:
                </p>
                <ul className="space-y-2">
                  <li>Tell you what personal data we hold about you</li>
                  <li>Correct it</li>
                  <li>Delete it</li>
                  <li>Stop using it, by withdrawing your consent</li>
                </ul>
              </div>
            </div>

            <div className="glass-panel p-6">
              <h2 className="font-serif text-2xl font-bold text-primary mb-4">
                Contact Us
              </h2>
              <div className="prose prose-lg max-w-none text-foreground/80">
                <p>
                  If you have any questions about this policy or want to use your rights, please write to us through the{" "}
                  <Link to="/contact" className="text-primary underline underline-offset-4">
                    contact page
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm text-foreground/75 mt-8 text-center">
            Last updated: December 2026
          </p>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Privacy;