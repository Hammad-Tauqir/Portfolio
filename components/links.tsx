import { Download, ExternalLink } from "lucide-react";
import { Github, Linkedin } from "./social-icons";
import { site } from "@/config/site";

export function CvLink() {
  if (!site.cv) return null;
  return (
    <a href={site.cv} download className="btn btn-outline">
      <Download size={15} aria-hidden="true" /> Download CV
    </a>
  );
}

/** Only profiles with a configured URL are rendered. */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`social-links ${className}`} aria-label="Social profiles">
      {[
        { name: "GitHub", url: site.github, Icon: Github },
        { name: "LinkedIn", url: site.linkedin, Icon: Linkedin },
        { name: "Upwork", url: site.upwork, Icon: ExternalLink },
      ].map(({ name, url, Icon }) =>
        url ? (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer">
            <Icon size={15} aria-hidden="true" />
            {name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null,
      )}
    </div>
  );
}
