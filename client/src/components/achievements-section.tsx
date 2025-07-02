import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Award, Shield, MonitorSpeaker } from "lucide-react";

const AchievementsSection = () => {
  const awards = [
    {
      title: "Spot Award - Platform Engineering Team",
      company: "Maersk, 2024",
      description: "For bootstrapping the Platform engineering team and creation of Internal Developer Platform with Crossplane",
      color: "border-l-yellow-500"
    },
    {
      title: "Spot Award - Team Contribution",
      company: "Salesforce, 2023",
      description: "For notable contribution to design discussions and onboarding new team members",
      color: "border-l-blue-500"
    },
    {
      title: "H1 SPOT Award - Training & Mentorship",
      company: "SAP, 2021",
      description: "For delivering training for new colleagues and being a mentor",
      color: "border-l-green-500"
    },
    {
      title: "H1/H2 SPOT Awards",
      company: "SAP, 2019",
      description: "For Alibaba Cloud Infrastructure Setup for S/4 HANA, IBP, SAP Hybris Marketing cloud",
      color: "border-l-purple-500"
    }
  ];

  const certifications = [
    {
      title: "Microsoft Certified: Azure Fundamentals",
      provider: "Microsoft",
      icon: MonitorSpeaker,
      color: "bg-blue-50 dark:bg-blue-900/20",
      iconColor: "bg-blue-600 text-white"
    },
    {
      title: "ACA Cloud Security Certification",
      provider: "Alibaba Cloud",
      icon: Shield,
      color: "bg-red-50 dark:bg-red-900/20",
      iconColor: "bg-red-600 text-white"
    },
    {
      title: "Linux Academy Certification",
      provider: "Linux Academy",
      icon: Award,
      color: "bg-green-50 dark:bg-green-900/20",
      iconColor: "bg-green-600 text-white"
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Achievements & Recognition</h2>
          <p className="text-xl text-muted-foreground">
            Awards and accomplishments throughout my career
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Awards */}
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-primary flex items-center">
                <Trophy className="mr-3 h-6 w-6" />
                Awards & Recognition
              </h3>
              <div className="space-y-6">
                {awards.map((award) => (
                  <div key={award.title} className={`border-l-4 ${award.color} pl-4`}>
                    <h4 className="font-semibold text-lg">{award.title}</h4>
                    <p className="text-muted-foreground">{award.company}</p>
                    <p className="text-sm text-muted-foreground mt-2">{award.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          {/* Certifications */}
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-primary flex items-center">
                <Award className="mr-3 h-6 w-6" />
                Certifications
              </h3>
              <div className="space-y-4">
                {certifications.map((cert) => (
                  <div key={cert.title} className={`flex items-center p-4 ${cert.color} rounded-lg`}>
                    <div className={`w-12 h-12 ${cert.iconColor} rounded-lg flex items-center justify-center mr-4`}>
                      <cert.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{cert.title}</h4>
                      <p className="text-sm text-muted-foreground">{cert.provider}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Key Accomplishments */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-8 text-center">Key Accomplishments</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">26+</div>
                <p className="text-primary-foreground/80">Data Center Projects Delivered</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">$M+</div>
                <p className="text-primary-foreground/80">Cost Savings Through Right-sizing</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">10+</div>
                <p className="text-primary-foreground/80">Years of DevOps Expertise</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AchievementsSection;
