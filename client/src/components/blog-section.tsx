import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PenLine, Linkedin, Mail } from "lucide-react";
import { siteContent } from "@/data/siteContent";

const BlogSection = () => {
  const { blogMeta, contact } = siteContent;

  return (
    <section id="writing" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-writing-title">
            {blogMeta.title}
          </h2>
          <p className="text-xl text-muted-foreground">{blogMeta.intro}</p>
        </div>

        <Card className="max-w-xl mx-auto bg-background/90 border-dashed">
          <CardHeader className="text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
              <PenLine className="h-7 w-7" />
            </div>
            <CardTitle className="text-2xl">{blogMeta.cardTitle}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-3 justify-center pb-8">
            <Button asChild variant="default">
              <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-4 w-4" />
                Connect on LinkedIn
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={`mailto:${contact.email}`}>
                <Mail className="mr-2 h-4 w-4" />
                Email me
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default BlogSection;
