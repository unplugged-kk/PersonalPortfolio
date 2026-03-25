import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, GraduationCap } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { getCertIcon, getMetricIcon } from "@/data/iconRegistry";

const AchievementsSection = () => {
  const {
    achievementsMeta,
    impactMetrics,
    certifications,
    leadershipHighlights,
  } = siteContent;

  return (
    <section id="achievements" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-achievements-title">
            {achievementsMeta.title}
          </h2>
          <p className="text-xl text-muted-foreground">{achievementsMeta.subtitle}</p>
        </div>

        <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground mb-12">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-8 text-center">{achievementsMeta.impactHeading}</h3>
            <div className="grid md:grid-cols-4 gap-8">
              {impactMetrics.map((metric) => {
                const MetricIcon = getMetricIcon(metric.iconKey);
                return (
                  <div
                    key={metric.label}
                    className="text-center"
                    data-testid={`stat-${metric.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <MetricIcon className="w-8 h-8 mx-auto mb-2 opacity-80" />
                    <div className="text-4xl font-bold mb-2">{metric.value}</div>
                    <p className="text-primary-foreground/90 font-semibold">{metric.label}</p>
                    <p className="text-primary-foreground/70 text-sm">{metric.description}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-primary flex items-center">
                <GraduationCap className="mr-3 h-6 w-6" />
                {achievementsMeta.certsHeading}
              </h3>
              <div className="space-y-4">
                {certifications.map((certGroup) => {
                  const CertIcon = getCertIcon(certGroup.iconKey);
                  return (
                    <div
                      key={certGroup.category}
                      className="space-y-2"
                      data-testid={`cert-group-${certGroup.category.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-8 h-8 ${certGroup.color} rounded-lg flex items-center justify-center text-white`}
                        >
                          <CertIcon className="h-4 w-4" />
                        </div>
                        <span className="font-semibold text-sm">{certGroup.category}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 ml-10">
                        {certGroup.certs.map((cert) => (
                          <Badge key={cert} variant="secondary" className="text-xs">
                            {cert}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-primary flex items-center">
                <Award className="mr-3 h-6 w-6" />
                {achievementsMeta.leadershipHeading}
              </h3>
              <div className="space-y-6">
                {leadershipHighlights.map((h) => (
                  <div key={h.title} className={`border-l-4 ${h.borderClass} pl-4`}>
                    <h4 className="font-semibold text-lg">{h.title}</h4>
                    <p className="text-muted-foreground">{h.body}</p>
                    <p className="text-sm text-muted-foreground mt-2">{h.detail}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
