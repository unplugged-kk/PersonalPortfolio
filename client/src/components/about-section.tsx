import { siteContent } from "@/data/siteContent";
import { formatInlineBold } from "@/lib/formatInlineBold";
import { FadeIn, SectionHeading, TerminalPanel } from "@/components/terminal-ui";

const AboutSection = () => {
  const { about } = siteContent;

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="term-container">
        <FadeIn>
          <SectionHeading
            index="01"
            title="about"
            subtitle={about.intro}
            command="cat about.md"
          />
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6">
          <FadeIn delay={0.05}>
            <TerminalPanel accent>
              <p className="text-xs text-muted-foreground mb-2">
                <span className="text-accent">$</span> cat current-role.md
              </p>
              <h3 className="text-lg md:text-xl font-semibold text-accent mb-3">
                {about.currentRoleTitle}
              </h3>
              <p className="text-foreground/85 text-sm md:text-base leading-relaxed">
                {formatInlineBold(about.currentRoleBody)}
              </p>
            </TerminalPanel>
          </FadeIn>

          <FadeIn delay={0.1}>
            <TerminalPanel>
              <p className="text-xs text-muted-foreground mb-2">
                <span className="text-accent">$</span> ls achievements/
              </p>
              <ul className="space-y-1.5 text-sm md:text-base text-foreground/90 font-mono">
                {about.keyAchievements.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-accent shrink-0">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </TerminalPanel>
          </FadeIn>

          <FadeIn delay={0.15}>
            <TerminalPanel>
              <p className="text-xs text-muted-foreground mb-2">
                <span className="text-accent">$</span> grep -i "competencies" .profile
              </p>
              <ul className="grid grid-cols-1 gap-1.5 text-sm md:text-base text-foreground/90 font-mono">
                {about.competencies.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="text-muted-foreground shrink-0">›</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </TerminalPanel>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="grid grid-rows-2 gap-6 h-full">
              <TerminalPanel>
                <p className="text-xs text-muted-foreground mb-2">
                  <span className="text-accent">$</span> cat education.md
                </p>
                <h3 className="text-sm font-semibold text-accent mb-2">
                  {about.educationTitle}
                </h3>
                <p className="text-foreground/85 text-sm leading-relaxed whitespace-pre-line">
                  {formatInlineBold(about.educationBody)}
                </p>
              </TerminalPanel>

              <TerminalPanel>
                <p className="text-xs text-muted-foreground mb-2">
                  <span className="text-accent">$</span> cat leadership.md
                </p>
                <h3 className="text-sm font-semibold text-accent mb-2">
                  {about.leadershipTitle}
                </h3>
                <p className="text-foreground/85 text-sm leading-relaxed">
                  {formatInlineBold(about.leadershipBody)}
                </p>
              </TerminalPanel>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
