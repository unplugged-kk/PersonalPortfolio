import { useState } from "react";
import { ChevronRight, GitBranch } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { FadeIn, SectionHeading, TerminalTag } from "@/components/terminal-ui";

const ProjectsSection = () => {
  const { projectsMeta, caseStudies } = siteContent;
  const [openId, setOpenId] = useState<string | null>(caseStudies[0]?.id ?? null);

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="term-container">
        <FadeIn>
          <SectionHeading
            index="02"
            title="case studies"
            subtitle={projectsMeta.subtitle}
            command="find ./work -type d -name 'case-study-*'"
          />
        </FadeIn>

        <div className="space-y-3">
          {caseStudies.map((study, i) => {
            const open = openId === study.id;
            return (
              <FadeIn key={study.id} delay={i * 0.04}>
                <article
                  className={`border ${
                    open ? "border-accent/60 bg-background-alt" : "border-border"
                  } transition-colors`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : study.id)}
                    aria-expanded={open}
                    aria-controls={`case-${study.id}`}
                    className="w-full text-left px-4 md:px-5 py-3 md:py-4 flex items-start gap-3 hover:bg-muted/40 term-focus"
                  >
                    <ChevronRight
                      className={`h-4 w-4 mt-0.5 text-accent shrink-0 transition-transform ${
                        open ? "rotate-90" : ""
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base md:text-lg font-semibold text-foreground">
                        {study.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-2">
                        <GitBranch className="h-3 w-3" />
                        {study.org}
                        <span className="opacity-50">·</span>
                        {study.role}
                      </p>
                    </div>
                    <span className="hidden md:inline text-[0.7rem] text-muted-foreground self-center tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </button>

                  {open && (
                    <div id={`case-${study.id}`} className="px-4 md:px-5 pb-5 pt-1 space-y-5">
                      <div className="flex flex-wrap gap-1.5">
                        {study.tags.map((t) => (
                          <TerminalTag key={t}>{t}</TerminalTag>
                        ))}
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-[0.7rem] text-accent uppercase tracking-wider mb-1">
                            # context
                          </p>
                          <p className="text-sm text-foreground/85 leading-relaxed">
                            {study.problem}
                          </p>
                        </div>
                        <div>
                          <p className="text-[0.7rem] text-accent uppercase tracking-wider mb-1">
                            # approach
                          </p>
                          <p className="text-sm text-foreground/85 leading-relaxed">
                            {study.approach}
                          </p>
                        </div>
                      </div>

                      <div>
                        <p className="text-[0.7rem] text-accent uppercase tracking-wider mb-1">
                          # results
                        </p>
                        <ul className="space-y-1 text-sm text-foreground/85">
                          {study.results.map((r) => (
                            <li key={r} className="flex gap-2">
                              <span className="text-accent shrink-0">✓</span>
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-l-2 border-accent/60 pl-3 bg-muted/30 py-2">
                        <p className="text-[0.7rem] text-accent uppercase tracking-wider mb-1">
                          # lessons
                        </p>
                        <p className="text-sm text-foreground/85 leading-relaxed italic">
                          {study.lessons}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
