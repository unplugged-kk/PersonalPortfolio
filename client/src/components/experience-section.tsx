import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { getExperienceIcon } from "@/data/iconRegistry";

const ExperienceSection = () => {
  const { experienceMeta, experience } = siteContent;

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-experience-title">
            {experienceMeta.title}
          </h2>
          <p className="text-xl text-muted-foreground">{experienceMeta.subtitle}</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {experience.map((exp, index) => {
            const Icon = getExperienceIcon(exp.iconKey);
            return (
              <div key={`${exp.company}-${exp.title}`} className="relative mb-12" data-testid={`card-experience-${index}`}>
                {index < experience.length - 1 && (
                  <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-border"></div>
                )}
                <div className="flex items-start">
                  <div
                    className={`w-16 h-16 ${exp.iconColor} rounded-full flex items-center justify-center mr-8 relative z-10`}
                  >
                    <Icon className="h-8 w-8" />
                  </div>
                  <Card className="flex-1 bg-muted/50">
                    <CardContent className="p-8">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-primary">{exp.title}</h3>
                          <p className="text-lg font-semibold text-foreground">{exp.company}</p>
                          <p className="text-sm text-muted-foreground">{exp.location}</p>
                        </div>
                        <div className="flex items-center text-muted-foreground mt-2 md:mt-0">
                          <Calendar className="mr-2 h-4 w-4" />
                          {exp.duration}
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-6">{exp.description}</p>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold mb-3 text-primary">Key Achievements:</h4>
                          <ul className="space-y-2 text-sm text-muted-foreground">
                            {exp.responsibilities.map((resp) => (
                              <li key={resp} className="flex items-start">
                                <span className="text-emerald-500 mr-2 mt-1">✓</span>
                                {resp}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-3 text-primary">Technologies:</h4>
                          <div className="flex flex-wrap gap-1">
                            {exp.technologies.map((tech) => (
                              <Badge key={tech} variant="secondary" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
