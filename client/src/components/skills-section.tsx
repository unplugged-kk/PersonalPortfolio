import { siteContent } from "@/data/siteContent";
import { FadeIn, SectionHeading, TerminalTag } from "@/components/terminal-ui";

const SkillsSection = () => {
  const { skillsMeta, skillCategories } = siteContent;

  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="term-container">
        <FadeIn>
          <SectionHeading
            index="04"
            title="skills"
            subtitle={skillsMeta.subtitle}
            command="cat /etc/skills/*.list"
          />
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-7">
          {skillCategories.map((cat, i) => (
            <FadeIn key={cat.title} delay={i * 0.03}>
              <div>
                <div className="flex items-baseline justify-between mb-2 pb-1.5 border-b border-border">
                  <h3 className="text-sm font-semibold text-accent uppercase tracking-wider">
                    {cat.title}
                  </h3>
                  <span className="text-[0.65rem] text-muted-foreground tabular-nums">
                    [{String(cat.skills.length).padStart(2, "0")} items]
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <TerminalTag key={s}>{s}</TerminalTag>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
