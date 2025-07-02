import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cloud, Box, Code, RefreshCw, BarChart3, Terminal } from "lucide-react";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Cloud Platforms",
      icon: Cloud,
      color: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
      badgeColor: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
      skills: ["Microsoft Azure", "Google Cloud", "Alibaba Cloud", "AWS"]
    },
    {
      title: "Containerization",
      icon: Box,
      color: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
      badgeColor: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
      skills: ["Kubernetes", "Docker", "AKS", "Istio"]
    },
    {
      title: "Infrastructure as Code",
      icon: Code,
      color: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
      badgeColor: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300",
      skills: ["Terraform", "Crossplane", "Ansible", "HashiCorp Vault", "HashiCorp Boundary"]
    },
    {
      title: "CI/CD & GitOps",
      icon: RefreshCw,
      color: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
      badgeColor: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300",
      skills: ["GitHub Actions", "Flux CD", "ArgoCD", "Spinnaker"]
    },
    {
      title: "Monitoring & Observability",
      icon: BarChart3,
      color: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
      badgeColor: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
      skills: ["Prometheus", "Grafana", "Komoplane", "Helm Dashboard", "Capacitor UI"]
    },
    {
      title: "Programming",
      icon: Terminal,
      color: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400",
      badgeColor: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300",
      skills: ["Go", "Python", "Shell Scripting"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Technical Expertise</h2>
          <p className="text-xl text-muted-foreground">
            Comprehensive technology stack and specialized skills
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <Card key={category.title} className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <category.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className={category.badgeColor}>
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
