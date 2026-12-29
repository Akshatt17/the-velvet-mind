import { ExternalLink } from "lucide-react";
import { HELPLINE_DIRECTORIES } from "@/data/helplines";

/** Cards linking to trusted helpline sites. */
const HelplineLinks = () => (
  <div className="grid gap-6 md:grid-cols-2">
    {HELPLINE_DIRECTORIES.map((site) => (
      <a
        key={site.url}
        href={site.url}
        target="_blank"
        rel="noopener noreferrer"
        className="glass-panel glass-panel-hover p-6"
      >
        <h3 className="font-serif text-lg font-bold text-primary mb-2 flex items-center gap-2">
          {site.title} <ExternalLink className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
        </h3>
        <p className="text-sm text-foreground/80">{site.description}</p>
      </a>
    ))}
  </div>
);

export default HelplineLinks;
