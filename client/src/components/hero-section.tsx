import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Linkedin, User, Cloud, Users, FileDown } from "lucide-react";
import profilePhoto from "/images/profile-photo.jpg";
import { siteContent } from "@/data/siteContent";
import { formatInlineBold } from "@/lib/formatInlineBold";

const HeroSection = () => {
  const { hero, profile, contact } = siteContent;

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToExperience = () => {
    document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-primary/5 to-blue-100/50 dark:from-background dark:to-muted/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-10 lg:mb-0 animate-slide-up">
            <div className="mb-6">
              <Badge
                variant="secondary"
                className="mb-4 bg-primary/10 text-primary hover:bg-primary/20"
                data-testid="badge-availability"
              >
                {hero.availabilityBadge}
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold mb-4 leading-tight" data-testid="text-name">
                {hero.namePrimary} <span className="text-primary">{hero.nameAccent}</span>
              </h1>
              <h2 className="text-xl lg:text-2xl text-muted-foreground mb-6" data-testid="text-title">
                {hero.headline}
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="text-summary">
                {formatInlineBold(hero.summary)}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <Button onClick={scrollToExperience} size="lg" className="group" data-testid="button-experience">
                <Users className="mr-2 h-4 w-4" />
                View Experience
              </Button>
              <Button variant="outline" onClick={scrollToProjects} size="lg" data-testid="button-projects">
                <Cloud className="mr-2 h-4 w-4" />
                Case Studies
              </Button>
              <Button variant="secondary" size="lg" asChild data-testid="button-resume">
                <a href={hero.resumePath} download>
                  <FileDown className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </Button>
              <Button variant="outline" onClick={scrollToContact} size="lg" data-testid="button-contact">
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </Button>
            </div>

            <div className="flex items-center space-x-6 mt-8">
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary text-2xl transition-colors"
                data-testid="link-linkedin"
              >
                <Linkedin />
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="text-muted-foreground hover:text-primary text-2xl transition-colors"
                data-testid="link-email"
              >
                <Mail />
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 flex justify-center lg:justify-end animate-fade-in">
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-primary/80 to-primary rounded-full flex items-center justify-center text-white text-6xl shadow-2xl overflow-hidden">
                <img
                  src={profilePhoto}
                  alt={profile.imageAlt}
                  className="w-full h-full object-cover"
                  data-testid="img-profile"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                    target.nextElementSibling?.classList.remove("hidden");
                  }}
                />
                <User className="hidden" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white text-2xl animate-bounce-slow">
                <Cloud />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
