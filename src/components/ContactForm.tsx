import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { sendContactMessage } from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "failed";

interface ContactFormProps {
  endpoint: string;
}

const ContactForm = ({ endpoint }: ContactFormProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setStatus("sending");
    const sent = await sendContactMessage(endpoint, { name, email, message, consent, website });
    setStatus(sent ? "sent" : "failed");
  };

  if (status === "sent") {
    return (
      <div role="status" className="glass-panel p-8 text-center">
        <h2 className="font-serif text-2xl font-bold text-primary mb-4">Message Sent</h2>
        <p className="text-foreground/80">
          Thank you for reaching out. We'll reply to the email address you gave us.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel space-y-6 p-8">
      <p className="text-sm text-foreground/80">
        Please don't include medical details or use this form in an emergency. Messages are
        not monitored around the clock.
      </p>
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium mb-2">Name</label>
        <Input id="contact-name" required maxLength={100} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="bg-card/60 border-border/60" />
      </div>
      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium mb-2">Email</label>
        <Input id="contact-email" required type="email" maxLength={254} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-card/60 border-border/60" />
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium mb-2">Message</label>
        <Textarea id="contact-message" required rows={5} maxLength={2000} value={message} onChange={(e) => setMessage(e.target.value)} className="bg-card/60 border-border/60" />
      </div>
      <div aria-hidden="true" className="hidden">
        <input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <div className="flex items-start gap-3">
        <Checkbox id="contact-consent" required checked={consent} onCheckedChange={(checked) => setConsent(checked === true)} className="mt-1" />
        <label htmlFor="contact-consent" className="text-sm text-foreground/80">
          I agree to my name, email and message being used to reply to me, as described in the{" "}
          <Link to="/privacy" className="text-primary hover:underline">privacy policy</Link>.
        </label>
      </div>
      {status === "failed" && (
        <p role="alert" className="text-sm font-medium text-destructive">
          Your message was not confirmed as sent. Your text is still here, so please try again in a little while.
        </p>
      )}
      <Button type="submit" variant="hero" size="lg" className="w-full" disabled={status === "sending" || !consent}>
        {status === "sending" ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
};

export default ContactForm;
