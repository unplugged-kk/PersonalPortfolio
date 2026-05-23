import { ArrowDownToLine, ExternalLink, Linkedin, Mail } from "lucide-react";
import profilePhoto from "/images/profile-photo.jpg";
import { siteContent } from "@/data/siteContent";
import { themeConfig } from "@/config/themeConfig";
import { TerminalCursor, TerminalTag } from "@/components/terminal-ui";

const HeroSection = () => {
  const { hero, profile, contact } = siteContent;
  const goTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const sigil = themeConfig.promptSymbol;

  return (
    <section id="top" className="relative pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="term-container">
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16 items-start">
          <div className="space-y-7 max-w-2xl">
            {/* prompt */}
            <p className="term-prompt text-sm md:text-base">
              <span className="sigil">{sigil}</span>
              <span className="text-foreground">whoami</span>
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
              {hero.namePrimary}{" "}
              <span className="text-accent">{hero.nameAccent}</span>
              <TerminalCursor />
            </h1>

            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              <span className="text-accent">→</span> {hero.headline}
            </p>

            {/* availability + location chips */}
            <div className="flex flex-wrap items-center gap-2">
              <TerminalTag accent>● {hero.availabilityBadge.toLowerCase()}</TerminalTag>
              <TerminalTag>11+ yrs</TerminalTag>
              <TerminalTag>multi-cloud</TerminalTag>
              <TerminalTag>remote · ist</TerminalTag>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={() => goTo("#experience")}
                className="term-btn term-btn-primary term-focus"
              >
                <span className="opacity-70">▸</span> ./experience
              </button>
              <button
                type="button"
                onClick={() => goTo("#projects")}
                className="term-btn term-focus"
              >
                <span className="opacity-70">▸</span> ./case-studies
              </button>
              <a
                href={hero.resumePath}
                download
                className="term-btn term-focus"
                data-testid="link-resume"
              >
                <ArrowDownToLine className="h-3.5 w-3.5" /> resume.pdf
              </a>
              <button
                type="button"
                onClick={() => goTo("#contact")}
                className="term-btn term-focus"
              >
                <Mail className="h-3.5 w-3.5" /> contact
              </button>
            </div>

            {/* social row */}
            <div className="flex items-center gap-4 pt-2 text-muted-foreground text-sm">
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent inline-flex items-center gap-1.5 term-focus"
              >
                <Linkedin className="h-4 w-4" /> linkedin
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent inline-flex items-center gap-1.5 term-focus"
              >
                <span className="font-mono">{"</>"}</span> github
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="hover:text-accent inline-flex items-center gap-1.5 term-focus"
              >
                <Mail className="h-4 w-4" /> {contact.emailDisplay}
              </a>
            </div>
          </div>

          {/* right column: portrait + cat about.md panel */}
          <div className="space-y-6 lg:pt-4">
            <div className="relative inline-block">
              <div className="absolute -inset-2 border border-accent/40 -z-10" aria-hidden />
              <img
                src={profilePhoto}
                alt={profile.imageAlt}
                width={320}
                height={320}
                loading="eager"
                decoding="async"
                className="w-56 sm:w-64 md:w-72 aspect-square object-cover grayscale contrast-110"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.visibility = "hidden";
                }}
                data-testid="img-profile"
              />
              <span className="absolute -bottom-3 left-2 px-2 py-0.5 text-[0.65rem] text-accent border border-accent bg-background">
                profile-photo.jpg
              </span>
            </div>

            <div className="term-panel max-w-md text-sm leading-relaxed">
              <p className="text-muted-foreground mb-2 text-xs">
                <span className="text-accent">{sigil}</span> cat hero.md
              </p>
              <p className="text-foreground/95">
                {hero.summary.replace(/\*\*(.+?)\*\*/g, "$1")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
