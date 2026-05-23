import { Github, Linkedin, Mail } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { themeConfig } from "@/config/themeConfig";

const Footer = () => {
  const { profile, contact } = siteContent;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border mt-20 py-8">
      <div className="term-container space-y-3">
        {themeConfig.showStatusBar && (
          <div className="flex flex-wrap items-center justify-between gap-3 text-[0.7rem] text-muted-foreground font-mono pb-3 border-b border-border/70">
            <div className="flex items-center gap-4">
              <span><span className="text-accent">●</span> online</span>
              <span>build:{themeConfig.buildId}</span>
              <span>theme:{themeConfig.accent}</span>
              <span>font:{themeConfig.font.toLowerCase().replace(/\s+/g, "-")}</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-accent transition-colors term-focus"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-accent transition-colors term-focus"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${contact.email}`}
                aria-label="Email"
                className="hover:text-accent transition-colors term-focus"
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}

        <div className="flex flex-col md:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <p>
            <span className="text-accent">©</span> {year} {profile.footerName} — {profile.footerTagline}
          </p>
          <p className="opacity-70">
            handcrafted in vim · deployed via static cdn · no trackers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
