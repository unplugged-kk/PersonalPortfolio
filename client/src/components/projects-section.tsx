import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { GitBranch } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { getCaseStudyIcon } from "@/data/iconRegistry";

const ProjectsSection = () => {
  const { projectsMeta, caseStudies } = siteContent;

  return (
    <section id="projects" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-projects-title">
            {projectsMeta.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{projectsMeta.subtitle}</p>
        </div>

        <Accordion type="single" collapsible className="max-w-4xl mx-auto space-y-4">
          {caseStudies.map((study) => {
            const StudyIcon = getCaseStudyIcon(study.iconKey);
            return (
              <AccordionItem
                key={study.id}
                value={study.id}
                className="border rounded-lg px-2 bg-background/80 backdrop-blur-sm"
              >
                <AccordionTrigger className="px-4 hover:no-underline">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-left">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                      aria-hidden
                    >
                      <StudyIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-lg">{study.title}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <GitBranch className="h-3.5 w-3.5" />
                        {study.org} · {study.role}
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-6">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {study.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card className="bg-muted/40 border-0 shadow-none">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base text-primary">Context</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-muted-foreground leading-relaxed">{study.problem}</CardContent>
                    </Card>
                    <Card className="bg-muted/40 border-0 shadow-none">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base text-primary">Approach</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-muted-foreground leading-relaxed">{study.approach}</CardContent>
                    </Card>
                  </div>
                  <div className="mt-6">
                    <h4 className="font-semibold mb-2 text-foreground">Results</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {study.results.map((r) => (
                        <li key={r} className="flex gap-2">
                          <span className="text-emerald-500 shrink-0">✓</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 p-4 rounded-lg border border-border/80 bg-primary/5">
                    <h4 className="font-semibold text-sm mb-1 text-primary">Lessons learned</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{study.lessons}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
};

export default ProjectsSection;
