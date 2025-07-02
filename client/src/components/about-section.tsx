import { Card, CardContent } from "@/components/ui/card";
import { Rocket, TrendingUp, Users, Cloud, Cog, Bot } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A result-driven engineer and inspirational leader with comprehensive expertise in platform engineering and DevOps transformation.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Card className="bg-muted/50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                  <Rocket className="mr-3 h-6 w-6" />
                  Current Role
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  As a <strong>Senior Platform Engineer at Maersk</strong>, I lead the development of the Maersk Developer Platform, supporting microservices workloads on Microsoft Azure. I specialize in designing scalable, secure infrastructure solutions and implementing comprehensive automation frameworks.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-muted/50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary flex items-center">
                  <TrendingUp className="mr-3 h-6 w-6" />
                  Key Achievements
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-emerald-500 mr-3 mt-1">✓</span>
                    Led 26+ data center projects across multi-cloud environments
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-500 mr-3 mt-1">✓</span>
                    Saved millions through infrastructure right-sizing initiatives
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-500 mr-3 mt-1">✓</span>
                    Automated 4-5 hours of manual work weekly through tooling
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-8">
            <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Core Competencies</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex items-center">
                    <Users className="w-6 h-6 mr-3" />
                    <span>Leadership & Team Development</span>
                  </div>
                  <div className="flex items-center">
                    <Cloud className="w-6 h-6 mr-3" />
                    <span>Cloud Strategy & Architecture</span>
                  </div>
                  <div className="flex items-center">
                    <Cog className="w-6 h-6 mr-3" />
                    <span>DevOps & CI/CD Orchestration</span>
                  </div>
                  <div className="flex items-center">
                    <Bot className="w-6 h-6 mr-3" />
                    <span>Infrastructure Automation</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-muted/50">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">Personal Values</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I believe in building high-caliber teams through mentoring and coaching, driving innovation through automation, and delivering consistent business value through strategic cloud transformations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
