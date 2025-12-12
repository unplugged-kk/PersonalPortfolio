import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Shield, Cloud, Server, Lock, GraduationCap, DollarSign, TrendingUp } from "lucide-react";

const AchievementsSection = () => {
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

  const impactMetrics = [
    {
      icon: DollarSign,
      value: "$500K+",
      label: "Annual Cost Savings",
      description: "AWS rightsizing initiative"
    },
    {
      icon: TrendingUp,
      value: "95%",
      label: "On-Time Delivery",
      description: "Team feature delivery rate"
    },
    {
      icon: Server,
      value: "50+",
      label: "Microservices",
      description: "Supported workloads"
    },
    {
      icon: Cloud,
      value: "5+",
      label: "Data Centers",
      description: "Full-scale builds delivered"
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-achievements-title">Impact & Certifications</h2>
          <p className="text-xl text-muted-foreground">
            18+ Professional Certifications and Measurable Business Impact
          </p>
        </div>
        
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground mb-12">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-8 text-center">Key Business Impact</h3>
            <div className="grid md:grid-cols-4 gap-8">
              {impactMetrics.map((metric) => (
                <div key={metric.label} className="text-center" data-testid={`stat-${metric.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <metric.icon className="w-8 h-8 mx-auto mb-2 opacity-80" />
                  <div className="text-4xl font-bold mb-2">{metric.value}</div>
                  <p className="text-primary-foreground/90 font-semibold">{metric.label}</p>
                  <p className="text-primary-foreground/70 text-sm">{metric.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-primary flex items-center">
                <GraduationCap className="mr-3 h-6 w-6" />
                Professional Certifications (18+)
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
          
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-primary flex items-center">
                <Award className="mr-3 h-6 w-6" />
                Leadership Highlights
              </h3>
              <div className="space-y-6">
                <div className="border-l-4 border-l-blue-500 pl-4">
                  <h4 className="font-semibold text-lg">Team Leadership</h4>
                  <p className="text-muted-foreground">Managed teams of 5-7 engineers across multiple time zones</p>
                  <p className="text-sm text-muted-foreground mt-2">Full product development lifecycle ownership including design, implementation, observability, and incident management</p>
                </div>
                <div className="border-l-4 border-l-green-500 pl-4">
                  <h4 className="font-semibold text-lg">Engineering Coaching</h4>
                  <p className="text-muted-foreground">Built individualized growth plans for engineers</p>
                  <p className="text-sm text-muted-foreground mt-2">Coached on product thinking, software engineering quality, and DevOps best practices</p>
                </div>
                <div className="border-l-4 border-l-purple-500 pl-4">
                  <h4 className="font-semibold text-lg">Cross-Functional Partnership</h4>
                  <p className="text-muted-foreground">Partnered with Product, Security, and Platform teams</p>
                  <p className="text-sm text-muted-foreground mt-2">Drove 2 successful enterprise-wide platform rollouts aligned with business objectives</p>
                </div>
                <div className="border-l-4 border-l-orange-500 pl-4">
                  <h4 className="font-semibold text-lg">Technical Innovation</h4>
                  <p className="text-muted-foreground">Guided PoCs for emerging tools and architectures</p>
                  <p className="text-sm text-muted-foreground mt-2">Influenced long-term multi-cloud platform strategy and technical decision-making</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
