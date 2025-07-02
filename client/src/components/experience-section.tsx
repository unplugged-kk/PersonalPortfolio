import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Ship, Cloud, Database } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Senior Platform Engineer",
      company: "A.P. Moller - Maersk",
      duration: "Feb 2024 - Present",
      icon: Ship,
      iconColor: "bg-primary text-primary-foreground",
      description: "Leading the development of the Maersk Developer Platform, supporting microservices workloads on Microsoft Azure with focus on scalable, secure infrastructure solutions and automation frameworks.",
      responsibilities: [
        "Cloud-native control plane development with Crossplane",
        "Custom CRDs and Azure resource compositions",
        "GitOps implementation with Flux CD",
        "Technical leadership of 5-person team",
        "Monitoring tools deployment (Komoplane, Helm Dashboard)"
      ],
      technologies: ["Azure", "AKS", "Crossplane", "Flux CD", "Go", "Terraform", "HashiCorp Vault", "HashiCorp Boundary", "Istio", "Prometheus", "Grafana"]
    },
    {
      title: "Senior Member (Technical Staff)",
      company: "Salesforce India Pvt Ltd",
      duration: "Oct 2021 - Feb 2024",
      icon: Cloud,
      iconColor: "bg-blue-600 text-white",
      description: "Led DevOps initiatives and cloud automation projects, contributing to Salesforce Hyperforce architecture and innovation roadmap.",
      responsibilities: [
        "Kubernetes cluster management & deployment",
        "Spinnaker pipeline development",
        "Team leadership & mentorship"
      ],
      technologies: ["Kubernetes", "Spinnaker", "ArgoCD"]
    },
    {
      title: "DevOps Engineer",
      company: "SAP Labs India",
      duration: "Jan 2017 - Oct 2021",
      icon: Database,
      iconColor: "bg-yellow-600 text-white",
      description: "Architected and deployed data center infrastructure across multiple cloud platforms including SAP Converged Cloud, Google Cloud, and Alibaba Cloud.",
      responsibilities: [
        "26 data center projects delivery",
        "S/4 HANA cloud infrastructure setup",
        "Multi-cloud platform management"
      ],
      technologies: ["GCP", "Alibaba Cloud", "OpenStack"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Professional Experience</h2>
          <p className="text-xl text-muted-foreground">
            A journey through leading technology organizations
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div key={exp.company} className="relative mb-12">
              {index < experiences.length - 1 && (
                <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-border"></div>
              )}
              <div className="flex items-start">
                <div className={`w-16 h-16 ${exp.iconColor} rounded-full flex items-center justify-center mr-8 relative z-10`}>
                  <exp.icon className="h-8 w-8" />
                </div>
                <Card className="flex-1 bg-muted/50">
                  <CardContent className="p-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-primary">{exp.title}</h3>
                        <p className="text-lg font-semibold text-foreground">{exp.company}</p>
                      </div>
                      <div className="flex items-center text-muted-foreground mt-2 md:mt-0">
                        <Calendar className="mr-2 h-4 w-4" />
                        {exp.duration}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-6">
                      {exp.description}
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3 text-primary">Key Responsibilities:</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          {exp.responsibilities.map((resp) => (
                            <li key={resp} className="flex items-start">
                              <span className="text-emerald-500 mr-2 mt-1">✓</span>
                              {resp}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3 text-primary">Technologies:</h4>
                        <div className="flex flex-wrap gap-1">
                          {exp.technologies.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
