import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Download, MapPin, Linkedin, Globe, User, Cloud } from "lucide-react";
import profilePhoto from "/images/profile-photo.jpg";

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDownloadResume = () => {
    window.open("https://kishorekumar.cloud", "_blank");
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
                Senior Platform Engineer • DevOps Specialist • Cloud Architect
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="text-summary">
                Result-driven Engineer and Inspirational Leader with <strong>11+ years of expertise</strong> in designing DevOps platforms, deploying application code, optimizing automation systems, and monitoring cloud infrastructure across Travel, ERP, Cloud, and CRM industries. Currently leading platform engineering at <strong>A.P. Moller - Maersk</strong>.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={scrollToContact} size="lg" className="group" data-testid="button-contact">
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </Button>
              <Button variant="outline" onClick={handleDownloadResume} size="lg" data-testid="button-website">
                <Globe className="mr-2 h-4 w-4" />
                Visit Website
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
                href="https://kishorekumar.cloud"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary text-2xl transition-colors"
                data-testid="link-website"
              >
                <Globe />
              </a>
              <div className="flex items-center text-muted-foreground" data-testid="text-location">
                <MapPin className="mr-2 h-4 w-4" />
                Jajpur, Odisha, India
              </div>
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
