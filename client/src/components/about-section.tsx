import { Card, CardContent } from "@/components/ui/card";
import { Rocket, TrendingUp, Users, Cloud, Cog, Bot, GraduationCap } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-about-title">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Result-driven Engineer and Inspirational Leader with comprehensive expertise in platform engineering, DevOps transformation, and cloud infrastructure.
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
                  As a <strong>Senior Platform Engineer at A.P. Moller - Maersk</strong>, I spearhead the design and deployment of scalable, secure infrastructure on Microsoft Azure, supporting 50+ microservices workloads. I lead a team of five engineers, overseeing sprints, architecture decisions, and mentorship — achieving 95% on-time feature delivery.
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
                    Reduced manual deployment effort by 40% through GitHub Actions and Flux CD
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-500 mr-3 mt-1">✓</span>
                    Reduced configuration drift by &gt;90% with GitOps implementation
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-500 mr-3 mt-1">✓</span>
                    Developed 20+ Terraform modules and Crossplane CRDs
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-500 mr-3 mt-1">✓</span>
                    Reduced MTTR by 35% with observability tools deployment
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
                    <span>Cloud Strategy & Multi-Cloud Management</span>
                  </div>
                  <div className="flex items-center">
                    <Cog className="w-6 h-6 mr-3" />
                    <span>DevOps & CI/CD Orchestration</span>
                  </div>
                  <div className="flex items-center">
                    <Bot className="w-6 h-6 mr-3" />
                    <span>Infrastructure Automation & GitOps</span>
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
                <h3 className="text-xl font-bold mb-4">Industry Experience</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Expertise across <strong>Travel, ERP, Cloud, and CRM industries</strong> — delivering thought leadership in DevOps, Monitoring, Automation, and Scripting while contributing to overall IT strategy and cloud infrastructure transformation.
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
