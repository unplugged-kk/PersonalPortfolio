import { ExternalLink, ArrowUpRight } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { FadeIn, SectionHeading } from "@/components/terminal-ui";

const OpenSourceSection = () => {
  const { openSourceMeta, openSourceCards } = siteContent;

  return (
    <section id="open-source" className="py-20 md:py-28">
      <div className="term-container">
        <FadeIn>
          <SectionHeading
            index="05"
            title="open source"
            subtitle={openSourceMeta.subtitle}
            command="git remote -v"
          />
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-4">
          {openSourceCards.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.05}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="term-panel block h-full group hover:border-accent/60 transition-colors term-focus"
              >
                <p className="text-[0.7rem] text-muted-foreground mb-2 flex items-center gap-1.5">
                  <ExternalLink className="h-3 w-3" />
                  {new URL(item.href).hostname.replace(/^www\./, "")}
                </p>
                <h3 className="text-base font-semibold mb-2 text-foreground group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {item.description}
                </p>
                <span className="inline-flex items-center gap-1 text-xs text-accent">
                  {item.cta}
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OpenSourceSection;
