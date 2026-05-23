import { siteContent } from "@/data/siteContent";
import { getMetricIcon } from "@/data/iconRegistry";
import { FadeIn, SectionHeading, TerminalPanel, TerminalTag } from "@/components/terminal-ui";

const AchievementsSection = () => {
  const { achievementsMeta, impactMetrics, certifications, leadershipHighlights } = siteContent;

  return (
    <section id="achievements" className="py-20 md:py-28">
      <div className="term-container">
        <FadeIn>
          <SectionHeading
            index="07"
            title="achievements"
            subtitle={achievementsMeta.subtitle}
            command="top -o impact"
          />
        </FadeIn>

        {/* impact metrics — htop-style grid */}
        <FadeIn>
          <div className="border border-border mb-10">
            <p className="text-xs text-muted-foreground px-4 py-2 border-b border-border flex items-center justify-between bg-background-alt">
              <span><span className="text-accent">$</span> {achievementsMeta.impactHeading.toLowerCase()}</span>
              <span className="text-[0.65rem] tabular-nums">{impactMetrics.length} rows</span>
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border">
              {impactMetrics.map((m) => {
                const Icon = getMetricIcon(m.iconKey);
                return (
                  <div
                    key={m.label}
                    className="p-5 text-left flex flex-col gap-1"
                    data-testid={`stat-${m.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <Icon className="h-4 w-4 text-muted-foreground mb-1" />
                    <div className="text-2xl md:text-3xl font-bold text-accent tabular-nums">
                      {m.value}
                    </div>
                    <p className="text-xs font-semibold text-foreground">{m.label}</p>
                    <p className="text-[0.7rem] text-muted-foreground">{m.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-6">
          <FadeIn>
            <TerminalPanel>
              <p className="text-xs text-muted-foreground mb-3">
                <span className="text-accent">$</span> apt list --installed | grep cert
              </p>
              <div className="space-y-3">
                {certifications.map((g) => (
                  <div key={g.category}>
                    <p className="text-[0.72rem] text-accent uppercase tracking-wider mb-1.5">
                      ▸ {g.category}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {g.certs.map((c) => (
                        <TerminalTag key={c}>{c}</TerminalTag>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </TerminalPanel>
          </FadeIn>

          <FadeIn delay={0.05}>
            <TerminalPanel>
              <p className="text-xs text-muted-foreground mb-3">
                <span className="text-accent">$</span> cat leadership-highlights.md
              </p>
              <ul className="space-y-4">
                {leadershipHighlights.map((h) => (
                  <li key={h.title}>
                    <p className="text-sm font-semibold text-foreground">
                      <span className="text-accent">›</span> {h.title}
                    </p>
                    <p className="text-sm text-foreground/85 mt-0.5">{h.body}</p>
                    <p className="text-xs text-muted-foreground mt-1 pl-3">{h.detail}</p>
                  </li>
                ))}
              </ul>
            </TerminalPanel>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
