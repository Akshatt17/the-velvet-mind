import { Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { SITE_CREDIT, SITE_LINKS } from "@/data/site-links";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Articles", href: "/articles" },
  { label: "Gallery", href: "/gallery" },
  { label: "Resources", href: "/resources" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Crisis Resources", href: "/crisis" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  { icon: Instagram, href: SITE_LINKS.instagram, label: "Instagram" },
  { icon: Youtube, href: SITE_LINKS.youtube, label: "YouTube" },
  { icon: Twitter, href: SITE_LINKS.x, label: "X (Twitter)" },
].filter((social) => social.href !== "");

/** A floating translucent slab — the scene (or page tint) shows through it. */
const Footer = () => {
  return (
    <footer className="px-4 pb-6 pt-10 sm:px-6 lg:px-8">
      <div className="glass-panel mx-auto max-w-6xl px-6 py-10 sm:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:gap-14">
          {/* Brand Column */}
          <div>
            <h2 className="mb-3 font-serif text-2xl font-semibold text-foreground">
              The Velvet Mind
            </h2>
            <p className="text-sm leading-relaxed text-foreground/75">
              A sanctuary for healing, reflection, and personal growth.
              Supporting your journey toward inner peace and transformation.
            </p>
            {socialLinks.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 font-serif text-base font-semibold text-foreground">
                  Connect With Us
                </h3>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 text-primary transition-colors duration-200 hover:bg-card/60"
                    >
                      <social.icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Links Column */}
          <div>
            <h3 className="mb-3 font-serif text-base font-semibold text-foreground">
              Quick Links
            </h3>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-sm text-foreground/75 transition-colors duration-200 hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

        </div>

        {/* Crisis Disclaimer */}
        <div className="mt-10 border-t border-foreground/10 pt-6">
          <p className="text-center text-xs leading-relaxed text-foreground/70">
            <strong className="text-foreground/90">Crisis Support:</strong> If
            you are in crisis or experiencing thoughts of self-harm, please
            reach out to a crisis helpline immediately. In India, call Tele
            MANAS on 14416 (free, 24/7), or 112 in an emergency. This website is not a
            substitute for professional mental health care.
          </p>
        </div>

        {/* Copyright */}
        <p className="mt-6 text-center text-xs text-foreground/75">
          © {new Date().getFullYear()} The Velvet Mind. All rights reserved.
          <br />
          Website by{" "}
          <a
            href={SITE_CREDIT.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-2 hover:text-primary hover:underline"
          >
            {SITE_CREDIT.name}
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
