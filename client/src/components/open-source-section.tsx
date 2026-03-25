import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { getOpenSourceIcon } from "@/data/iconRegistry";

const OpenSourceSection = () => {
  const { openSourceMeta, openSourceCards } = siteContent;

  return (
    <section id="open-source" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            {openSourceMeta.badge}
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-opensource-title">
            {openSourceMeta.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{openSourceMeta.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {openSourceCards.map((item) => {
            const Icon = getOpenSourceIcon(item.iconKey);
            return (
              <Card
                key={item.title}
                className="flex flex-col bg-muted/30 border-border/80 hover:border-primary/30 transition-colors"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-2">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">{item.description}</p>
                  <Button variant="outline" className="w-full gap-2" asChild>
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      {item.cta}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OpenSourceSection;
