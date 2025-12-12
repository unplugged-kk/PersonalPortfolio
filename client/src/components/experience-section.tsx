import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Ship, Cloud, Database, Server } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Senior Platform Engineer",
      company: "A.P. Moller - Maersk",
      duration: "January 2024 - Present",
      location: "Remote",
      icon: Ship,
      iconColor: "bg-primary text-primary-foreground",
      description: "Built and managed a fully-remote, geographically distributed team of 5 infrastructure engineers across multiple time zones, achieving 95% on-time feature delivery.",
      responsibilities: [
        "Led multi-cloud infrastructure strategy across AWS, Azure supporting 50+ microservices workloads",
        "Developed 20+ Terraform modules and Crossplane CRDs, improving provisioning efficiency by 40%",
        "Oversaw hiring, onboarding, sprint planning, architecture decisions, and career development",
        "Coached engineers on product thinking, software engineering quality, and DevOps best practices",
        "Integrated GitHub Actions and Flux CD pipelines, reducing manual deployment effort by 40%",
        "Implemented GitOps with Flux CD, reducing configuration drift by >90%",
        "Deployed observability tools (Komoplane, Helm Dashboard, Prometheus, Grafana), reducing MTTR by 35%",
        "Partnered with Product, Security, and Platform teams for 2 successful enterprise-wide rollouts"
      ],
      technologies: ["AWS", "Azure", "AKS", "Crossplane", "Terraform", "Flux CD", "GitHub Actions", "HashiCorp Vault", "Kubernetes", "Prometheus", "Grafana"]
    },
    {
      title: "Senior Member (Technical Staff)",
      company: "Salesforce India Pvt Ltd",
      duration: "October 2021 - December 2024",
      location: "Bangalore",
      icon: Cloud,
      iconColor: "bg-blue-600 text-white",
      description: "Managed and coached a team of 3 DevOps and infrastructure engineers, achieving 95% on-time delivery and 25% improvement in team velocity.",
      responsibilities: [
        "Led team through full product development lifecycle for Java microservices on AWS and Kubernetes",
        "Optimized AWS EC2 infrastructure through rightsizing, delivering $500K+ in annual cost savings",
        "Built CI/CD pipelines with Docker, Kubernetes, GitHub Actions, Helm, Flux CD reducing deployment time by 40%",
        "Deployed and optimized Spinnaker pipelines with >95% pipeline success rate",
        "Architected Kubernetes clusters on AWS supporting multi-team workloads",
        "Created Grafana and Prometheus dashboards, reducing MTTR by 20%"
      ],
      technologies: ["AWS", "Kubernetes", "Docker", "Spinnaker", "GitHub Actions", "Helm", "Flux CD", "Java", "Spring Boot", "Grafana", "Prometheus"]
    },
    {
      title: "DevOps Engineer",
      company: "SAP Labs India",
      duration: "April 2018 - October 2021",
      location: "Bangalore",
      icon: Database,
      iconColor: "bg-yellow-600 text-white",
      description: "Managed multi-cloud infrastructure operations across AWS, GCP, Alibaba Cloud, and SAP Converged Cloud, ensuring 99.9% uptime.",
      responsibilities: [
        "Led 5+ full-scale data center builds across SAP Converged Cloud, AliCloud, AWS, and GCP",
        "Coached and developed junior engineers on cloud operations, Terraform automation, and incident management",
        "Built automation pipelines with Chef and Ansible, reducing deployment errors by 40%",
        "Performed SLES migrations (11 → 15), reducing operational risks by 20%",
        "Provisioned dev environments across Azure, GCP, AWS, AliCloud, cutting onboarding time by 50%"
      ],
      technologies: ["AWS", "GCP", "Alibaba Cloud", "SAP Converged Cloud", "OpenStack", "Chef", "Ansible", "Linux", "Nagios", "Terraform"]
    },
    {
      title: "System Engineer",
      company: "Tech Mahindra Limited",
      duration: "June 2014 - December 2016",
      location: "Chandigarh",
      icon: Server,
      iconColor: "bg-purple-600 text-white",
      description: "Automated and optimized UNIX and database scripts/processes, improving operational efficiency and reducing manual interventions by ~25%.",
      responsibilities: [
        "Led client requirement gathering and managed L2/L3 production support",
        "Administered Linux-based firewalls, handling rule-based access and intrusion detection",
        "Configured YUM, FTP, and NFS servers for automated deployments, reducing setup time by ~40%"
      ],
      technologies: ["Linux", "UNIX", "Shell Scripting", "Firewalls", "NFS", "FTP"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-experience-title">Professional Experience</h2>
          <p className="text-xl text-muted-foreground">
            11+ years of progressive leadership across enterprise organizations
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div key={exp.company} className="relative mb-12" data-testid={`card-experience-${index}`}>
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
                        <p className="text-sm text-muted-foreground">{exp.location}</p>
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
                        <h4 className="font-semibold mb-3 text-primary">Key Achievements:</h4>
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
