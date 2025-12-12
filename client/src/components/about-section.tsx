import { Card, CardContent } from "@/components/ui/card";
import { Rocket, TrendingUp, Users, Cloud, Cog, Bot, GraduationCap, DollarSign } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-about-title">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Infrastructure Engineering Lead with 11+ years building and leading high-performing teams across multi-cloud environments. Expert in Terraform and Crossplane based infrastructure automation, CI/CD, and creating seamless developer experiences.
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
                  As a <strong>Senior Platform Engineer at A.P. Moller - Maersk</strong>, I build and manage a fully-remote, geographically distributed team of 5 infrastructure engineers. I lead multi-cloud infrastructure strategy across AWS and Azure, supporting 50+ microservices workloads aligned with enterprise cloud strategies.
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
                    Achieved 95% on-time feature delivery with distributed team
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-500 mr-3 mt-1">✓</span>
                    Reduced manual deployment effort by 40% with GitHub Actions and Flux CD
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-500 mr-3 mt-1">✓</span>
                    Delivered $500K+ in annual cost savings through AWS rightsizing
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-500 mr-3 mt-1">✓</span>
                    Reduced configuration drift by &gt;90% with GitOps implementation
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
                    <span>People Management & Team Leadership</span>
                  </div>
                  <div className="flex items-center">
                    <Cloud className="w-6 h-6 mr-3" />
                    <span>Multi-Cloud Strategy (AWS, Azure, GCP)</span>
                  </div>
                  <div className="flex items-center">
                    <Cog className="w-6 h-6 mr-3" />
                    <span>Product Development Lifecycle</span>
                  </div>
                  <div className="flex items-center">
                    <Bot className="w-6 h-6 mr-3" />
                    <span>Infrastructure Automation & GitOps</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="w-6 h-6 mr-3" />
                    <span>Cost Optimization & Efficiency</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-muted/50">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <GraduationCap className="mr-3 h-5 w-5" />
                  Education
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  <strong>B. Tech. in Electrical and Electronic Engineering</strong><br />
                  BPUT, Odisha (2013)<br />
                  CGPA: 7.0
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-muted/50">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">Leadership Philosophy</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Adept at <strong>coaching engineers</strong>, driving technical excellence, and partnering cross-functionally to align infrastructure with business outcomes. Expert in creating individualized growth plans and fostering team ownership of product roadmaps.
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
