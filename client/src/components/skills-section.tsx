import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cloud, Box, Code, RefreshCw, BarChart3, Terminal, Users, Server } from "lucide-react";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Cloud Platforms",
      icon: Cloud,
      color: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
      badgeColor: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
      skills: ["AWS", "Microsoft Azure", "Google Cloud Platform", "Alibaba Cloud", "SAP Converged Cloud", "OpenStack"]
    },
    {
      title: "Containerization & Orchestration",
      icon: Box,
      color: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
      badgeColor: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
      skills: ["Kubernetes", "AKS", "Docker", "Helm"]
    },
    {
      title: "Infrastructure as Code",
      icon: Code,
      color: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
      badgeColor: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300",
      skills: ["Terraform", "Crossplane", "Ansible", "Chef", "HashiCorp Vault", "HashiCorp Boundary"]
    },
    {
      title: "CI/CD & GitOps",
      icon: RefreshCw,
      color: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
      badgeColor: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300",
      skills: ["GitHub Actions", "Flux CD", "Argo CD", "Spinnaker"]
    },
    {
      title: "Monitoring & Observability",
      icon: BarChart3,
      color: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
      badgeColor: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
      skills: ["Prometheus", "Grafana", "Komoplane", "Helm Dashboard", "Capacitor UI", "Nagios"]
    },
    {
      title: "Programming & Development",
      icon: Terminal,
      color: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400",
      badgeColor: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300",
      skills: ["Go", "Java Microservices", "Spring Boot", "Shell Scripting", "Automation"]
    },
    {
      title: "Linux & Infrastructure",
      icon: Server,
      color: "bg-gray-100 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400",
      badgeColor: "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-300",
      skills: ["Linux/Unix", "DNS", "LDAP", "Apache", "NFS", "Object Storage"]
    },
    {
      title: "Leadership & Management",
      icon: Users,
      color: "bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400",
      badgeColor: "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300",
      skills: ["People Management", "Team Leadership", "Coaching", "Product Development Lifecycle", "Incident Management", "Release Strategies", "Cross-Functional Collaboration", "Agile"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-skills-title">Technical Expertise</h2>
          <p className="text-xl text-muted-foreground">
            Comprehensive technology stack and leadership skills
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <Card key={category.title} className="shadow-lg hover:shadow-xl transition-shadow" data-testid={`card-skill-${category.title.toLowerCase().replace(/\s+/g, '-')}`}>
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <div className={`w-14 h-14 ${category.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                    <category.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className={`${category.badgeColor} text-xs`}>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
