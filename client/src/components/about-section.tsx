import { Card, CardContent } from "@/components/ui/card";
import { Rocket, TrendingUp, Users, Cloud, Cog, Bot, GraduationCap, DollarSign } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { formatInlineBold } from "@/lib/formatInlineBold";

const AboutSection = () => {
  const { about } = siteContent;

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-about-title">
            {about.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{about.intro}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Card className="bg-muted/50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                  <Rocket className="mr-3 h-6 w-6" />
                  {about.currentRoleTitle}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{formatInlineBold(about.currentRoleBody)}</p>
              </CardContent>
            </Card>

            <Card className="bg-muted/50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                  <TrendingUp className="mr-3 h-6 w-6" />
                  Key Achievements
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  {about.keyAchievements.map((item) => (
                    <li key={item} className="flex items-start">
                      <span className="text-emerald-500 mr-3 mt-1">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Core Competencies</h3>
                <div className="grid grid-cols-1 gap-4">
                  {about.competencies.map((line) => (
                    <div key={line} className="flex items-center">
                      {line.includes("People") || line.includes("Leadership") ? (
                        <Users className="w-6 h-6 mr-3 shrink-0" />
                      ) : line.includes("Cloud") ? (
                        <Cloud className="w-6 h-6 mr-3 shrink-0" />
                      ) : line.includes("Product") ? (
                        <Cog className="w-6 h-6 mr-3 shrink-0" />
                      ) : line.includes("Automation") || line.includes("GitOps") ? (
                        <Bot className="w-6 h-6 mr-3 shrink-0" />
                      ) : line.includes("Cost") ? (
                        <DollarSign className="w-6 h-6 mr-3 shrink-0" />
                      ) : (
                        <Cog className="w-6 h-6 mr-3 shrink-0" />
                      )}
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-muted/50">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <GraduationCap className="mr-3 h-5 w-5" />
                  {about.educationTitle}
                </h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                  {formatInlineBold(about.educationBody)}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-muted/50">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">{about.leadershipTitle}</h3>
                <p className="text-muted-foreground leading-relaxed">{formatInlineBold(about.leadershipBody)}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
