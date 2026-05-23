import { Calendar, MapPin } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { FadeIn, SectionHeading, TerminalTag } from "@/components/terminal-ui";

const ExperienceSection = () => {
  const { experienceMeta, experience } = siteContent;

  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="term-container">
        <FadeIn>
          <SectionHeading
            index="03"
            title="experience"
            subtitle={experienceMeta.subtitle}
            command="ls -lth ./experience"
          />
        </FadeIn>

        <ol className="relative border-l border-border/80 ml-2 md:ml-4 space-y-10">
          {experience.map((exp, i) => (
            <FadeIn key={`${exp.company}-${exp.title}`} delay={i * 0.04}>
              <li className="pl-6 md:pl-10 relative">
                {/* node marker */}
                <span
                  className="absolute -left-[7px] top-1 w-3 h-3 border border-accent bg-background"
                  aria-hidden
                />
                <span
                  className="absolute -left-[2px] top-[10px] w-[6px] h-[2px] bg-border"
                  aria-hidden
                />

                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-2">
                  <div>
                    <h3 className="text-base md:text-lg font-semibold text-foreground">
                      <span className="text-accent">{exp.title}</span>
                      <span className="text-muted-foreground"> @ </span>
                      {exp.company}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {exp.location}
                      </span>
                    </p>
                  </div>
                </div>

                <p className="text-sm md:text-[0.95rem] text-foreground/80 leading-relaxed mb-3 max-w-3xl">
                  {exp.description}
                </p>

                <ul className="space-y-1.5 text-sm text-foreground/85 mb-4">
                  {exp.responsibilities.map((r, idx) => (
                    <li key={r} className="flex gap-2">
                      <span className="text-muted-foreground select-none shrink-0">
                        {idx === exp.responsibilities.length - 1 ? "└─" : "├─"}
                      </span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <TerminalTag key={tech}>{tech}</TerminalTag>
                  ))}
                </div>
              </li>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;
