import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Linkedin, User, Cloud, Users } from "lucide-react";
import profilePhoto from "/images/profile-photo.jpg";

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToExperience = () => {
    const element = document.querySelector("#experience");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-primary/5 to-blue-100/50 dark:from-background dark:to-muted/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-10 lg:mb-0 animate-slide-up">
            <div className="mb-6">
              <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary hover:bg-primary/20" data-testid="badge-availability">
                Available for New Opportunities
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold mb-4 leading-tight" data-testid="text-name">
                Kishore Kumar{" "}
                <span className="text-primary">Behera</span>
              </h1>
              <h2 className="text-xl lg:text-2xl text-muted-foreground mb-6" data-testid="text-title">
                Infrastructure Engineering Lead • Multi-Cloud Expert
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="text-summary">
                Infrastructure Engineering Lead with <strong>11+ years</strong> building and leading high-performing teams across multi-cloud environments (AWS, Azure, GCP). Proven track record managing teams of 5-7 engineers through full product development lifecycles. Delivered <strong>$500K+ in cost optimization</strong> and built scalable platforms supporting <strong>50+ microservices</strong>.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={scrollToExperience} size="lg" className="group" data-testid="button-experience">
                <Users className="mr-2 h-4 w-4" />
                View Experience
              </Button>
              <Button variant="outline" onClick={scrollToContact} size="lg" data-testid="button-contact">
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </Button>
            </div>
            
            <div className="flex items-center space-x-6 mt-8">
              <a
                href="https://linkedin.com/in/kishorekumarbehera"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary text-2xl transition-colors"
                data-testid="link-linkedin"
              >
                <Linkedin />
              </a>
              <a
                href="mailto:kishore.kumar.behera@protonmail.com"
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
                  alt="Kishore Kumar Behera" 
                  className="w-full h-full object-cover"
                  data-testid="img-profile"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.nextElementSibling?.classList.remove('hidden');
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
