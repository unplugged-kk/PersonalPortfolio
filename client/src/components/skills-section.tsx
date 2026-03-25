import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { siteContent } from "@/data/siteContent";
import { getSkillIcon } from "@/data/iconRegistry";

const SkillsSection = () => {
  const { skillsMeta, skillCategories } = siteContent;

  return (
    <section id="skills" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-skills-title">
            {skillsMeta.title}
          </h2>
          <p className="text-xl text-muted-foreground">{skillsMeta.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => {
            const Icon = getSkillIcon(category.iconKey);
            return (
              <Card
                key={category.title}
                className="shadow-lg hover:shadow-xl transition-shadow"
                data-testid={`card-skill-${category.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <div
                      className={`w-14 h-14 ${category.color} rounded-full flex items-center justify-center mx-auto mb-3`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-lg font-bold">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className={`${category.badgeColor} text-xs`}>
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
