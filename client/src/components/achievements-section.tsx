import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, Shield, Cloud, Server, Lock, GraduationCap } from "lucide-react";

const AchievementsSection = () => {
  const awards = [
    {
      title: "Spot Award - Platform Engineering",
      company: "Maersk, 2024",
      description: "For bootstrapping the Platform engineering team and creation of Internal Developer Platform with Crossplane",
      color: "border-l-yellow-500"
    },
    {
      title: "Spot Award - Team Contribution",
      company: "Salesforce, 2023",
      description: "For notable contribution to design discussions and onboarding and training for new team members",
      color: "border-l-blue-500"
    },
    {
      title: "H1 SPOT Award - Training & Mentorship",
      company: "SAP, 2021",
      description: "For delivering training for new colleagues and being a mentor for a smooth transition to the team",
      color: "border-l-green-500"
    },
    {
      title: "H1/H2 SPOT Awards",
      company: "SAP, 2019",
      description: "For Alibaba Cloud Infra Setup for S/4 HANA, IBP, SAP Hybris Marketing cloud",
      color: "border-l-purple-500"
    }
  ];

  const certifications = [
    {
      category: "Kubernetes & Containers",
      icon: Server,
      color: "bg-blue-600",
      certs: ["Certified Kubernetes Administrator (CKA)"]
    },
    {
      category: "HashiCorp",
      icon: Lock,
      color: "bg-purple-600",
      certs: ["Terraform Certified Associate", "Vault Certified Associate"]
    },
    {
      category: "Microsoft Azure",
      icon: Cloud,
      color: "bg-sky-600",
      certs: ["Azure Fundamentals AZ-900", "Azure Administrator AZ-103", "Azure Security Engineer AZ-500", "Microsoft Certified Trainer (MCT)"]
    },
    {
      category: "Google Cloud",
      icon: Cloud,
      color: "bg-red-600",
      certs: ["Professional Cloud Architect", "Professional Cloud Developer", "Associate Cloud Engineer", "Professional Network Engineer", "Professional Security Engineer"]
    },
    {
      category: "Alibaba Cloud",
      icon: Cloud,
      color: "bg-orange-600",
      certs: ["Cloud Computing Associate", "Cloud Security Associate"]
    },
    {
      category: "Linux & Security",
      icon: Shield,
      color: "bg-green-600",
      certs: ["RHCSA", "RHCE on RHEL 7.0", "Certified in Cybersecurity (CC) by ISC2", "ITILv3/4 Foundation"]
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-achievements-title">Achievements & Certifications</h2>
          <p className="text-xl text-muted-foreground">
            18+ Professional Certifications and Career Awards
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-primary flex items-center">
                <Trophy className="mr-3 h-6 w-6" />
                Awards & Recognition
              </h3>
              <div className="space-y-6">
                {awards.map((award) => (
                  <div key={award.title} className={`border-l-4 ${award.color} pl-4`} data-testid={`card-award-${award.company.split(',')[0].toLowerCase()}`}>
                    <h4 className="font-semibold text-lg">{award.title}</h4>
                    <p className="text-muted-foreground">{award.company}</p>
                    <p className="text-sm text-muted-foreground mt-2">{award.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-primary flex items-center">
                <GraduationCap className="mr-3 h-6 w-6" />
                Certifications (18+)
              </h3>
              <div className="space-y-4">
                {certifications.map((certGroup) => (
                  <div key={certGroup.category} className="space-y-2" data-testid={`cert-group-${certGroup.category.toLowerCase().replace(/\s+/g, '-')}`}>
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 ${certGroup.color} rounded-lg flex items-center justify-center text-white`}>
                        <certGroup.icon className="h-4 w-4" />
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
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-8 text-center">Key Metrics & Impact</h3>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center" data-testid="stat-years">
                <div className="text-4xl font-bold mb-2">11+</div>
                <p className="text-primary-foreground/80">Years of DevOps Expertise</p>
              </div>
              <div className="text-center" data-testid="stat-microservices">
                <div className="text-4xl font-bold mb-2">50+</div>
                <p className="text-primary-foreground/80">Microservices Workloads Supported</p>
              </div>
              <div className="text-center" data-testid="stat-certifications">
                <div className="text-4xl font-bold mb-2">18+</div>
                <p className="text-primary-foreground/80">Professional Certifications</p>
              </div>
              <div className="text-center" data-testid="stat-datacenters">
                <div className="text-4xl font-bold mb-2">5+</div>
                <p className="text-primary-foreground/80">Data Center Builds Delivered</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AchievementsSection;
