import type { SiteContent } from "./siteContentTypes";

export const defaultSiteContent: SiteContent = {
  navItems: [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills" },
    { href: "#open-source", label: "Open source" },
    { href: "#writing", label: "Writing" },
    { href: "#achievements", label: "Achievements" },
    { href: "#contact", label: "Contact" },
  ],
  seo: {
    siteUrl: "https://unplugged-kk.github.io/",
    title: "Kishore Kumar Behera — Platform & Infrastructure Engineering Lead",
    description:
      "Infrastructure Engineering Lead with 11+ years in multi-cloud platforms, Kubernetes, GitOps, and team leadership. AWS, Azure, GCP, Terraform, and platform reliability at scale.",
    keywords:
      "Platform Engineer, DevOps, Infrastructure Lead, Engineering Manager, Kubernetes, Terraform, AWS, Azure, GitOps, SRE",
    ogImagePath: "/images/profile-photo.jpg",
    jsonLd: {
      jobTitle: "Senior Platform Engineer / Infrastructure Engineering Lead",
      knowsAbout: [
        "Kubernetes",
        "Terraform",
        "Amazon Web Services",
        "Microsoft Azure",
        "Google Cloud Platform",
        "GitOps",
        "Platform Engineering",
        "DevOps",
      ],
    },
  },
  profile: {
    fullName: "Kishore Kumar Behera",
    navBrand: "Kishore Kumar Behera",
    footerName: "Kishore Kumar Behera",
    footerTagline: "Infrastructure Engineering Lead • Platform & DevOps",
    imageAlt: "Kishore Kumar Behera",
    githubUrl: "https://github.com/unplugged-kk",
  },
  hero: {
    availabilityBadge: "Available for New Opportunities",
    namePrimary: "Kishore Kumar",
    nameAccent: "Behera",
    headline: "Infrastructure Engineering Lead • Multi-Cloud Expert",
    summary:
      "Infrastructure Engineering Lead with **11+ years** building and leading high-performing teams across multi-cloud environments (AWS, Azure, GCP). Proven track record managing teams of 5-7 engineers through full product development lifecycles. Delivered **$500K+ in cost optimization** and built scalable platforms supporting **50+ microservices**.",
    resumePath: "/resume.pdf",
  },
  about: {
    title: "About Me",
    intro:
      "Infrastructure Engineering Lead with 11+ years building and leading high-performing teams across multi-cloud environments. Expert in Terraform and Crossplane based infrastructure automation, CI/CD, and creating seamless developer experiences.",
    currentRoleTitle: "Current Role",
    currentRoleBody:
      "As a **Senior Platform Engineer at A.P. Moller - Maersk**, I build and manage a fully-remote, geographically distributed team of 5 infrastructure engineers. I lead multi-cloud infrastructure strategy across AWS and Azure, supporting 50+ microservices workloads aligned with enterprise cloud strategies.",
    keyAchievements: [
      "Achieved 95% on-time feature delivery with distributed team",
      "Reduced manual deployment effort by 40% with GitHub Actions and Flux CD",
      "Delivered $500K+ in annual cost savings through AWS rightsizing",
      "Reduced configuration drift by >90% with GitOps implementation",
    ],
    competencies: [
      "People Management & Team Leadership",
      "Multi-Cloud Strategy (AWS, Azure, GCP)",
      "Product Development Lifecycle",
      "Infrastructure Automation & GitOps",
      "Cost Optimization & Efficiency",
    ],
    educationTitle: "Education",
    educationBody:
      "**B. Tech. in Electrical and Electronic Engineering**\nBPUT, Odisha (2013)\nCGPA: 7.0",
    leadershipTitle: "Leadership Philosophy",
    leadershipBody:
      "Adept at **coaching engineers**, driving technical excellence, and partnering cross-functionally to align infrastructure with business outcomes. Expert in creating individualized growth plans and fostering team ownership of product roadmaps.",
  },
  experienceMeta: {
    title: "Professional Experience",
    subtitle: "11+ years of progressive leadership across enterprise organizations",
  },
  experience: [
    {
      title: "Senior Platform Engineer",
      company: "A.P. Moller - Maersk",
      duration: "January 2024 - Present",
      location: "Remote",
      iconKey: "ship",
      iconColor: "bg-primary text-primary-foreground",
      description:
        "Built and managed a fully-remote, geographically distributed team of 5 infrastructure engineers across multiple time zones, achieving 95% on-time feature delivery.",
      responsibilities: [
        "Led multi-cloud infrastructure strategy across AWS, Azure supporting 50+ microservices workloads",
        "Developed 20+ Terraform modules and Crossplane CRDs, improving provisioning efficiency by 40%",
        "Oversaw hiring, onboarding, sprint planning, architecture decisions, and career development",
        "Coached engineers on product thinking, software engineering quality, and DevOps best practices",
        "Integrated GitHub Actions and Flux CD pipelines, reducing manual deployment effort by 40%",
        "Implemented GitOps with Flux CD, reducing configuration drift by >90%",
        "Deployed observability tools (Komoplane, Helm Dashboard, Prometheus, Grafana), reducing MTTR by 35%",
        "Partnered with Product, Security, and Platform teams for 2 successful enterprise-wide rollouts",
      ],
      technologies: [
        "AWS",
        "Azure",
        "AKS",
        "Crossplane",
        "Terraform",
        "Flux CD",
        "GitHub Actions",
        "HashiCorp Vault",
        "Kubernetes",
        "Prometheus",
        "Grafana",
      ],
    },
    {
      title: "Senior Member (Technical Staff)",
      company: "Salesforce India Pvt Ltd",
      duration: "October 2021 - December 2024",
      location: "Bangalore",
      iconKey: "cloud",
      iconColor: "bg-blue-600 text-white",
      description:
        "Managed and coached a team of 3 DevOps and infrastructure engineers, achieving 95% on-time delivery and 25% improvement in team velocity.",
      responsibilities: [
        "Led team through full product development lifecycle for Java microservices on AWS and Kubernetes",
        "Optimized AWS EC2 infrastructure through rightsizing, delivering $500K+ in annual cost savings",
        "Built CI/CD pipelines with Docker, Kubernetes, GitHub Actions, Helm, Flux CD reducing deployment time by 40%",
        "Deployed and optimized Spinnaker pipelines with >95% pipeline success rate",
        "Architected Kubernetes clusters on AWS supporting multi-team workloads",
        "Created Grafana and Prometheus dashboards, reducing MTTR by 20%",
      ],
      technologies: [
        "AWS",
        "Kubernetes",
        "Docker",
        "Spinnaker",
        "GitHub Actions",
        "Helm",
        "Flux CD",
        "Java",
        "Spring Boot",
        "Grafana",
        "Prometheus",
      ],
    },
    {
      title: "DevOps Engineer",
      company: "SAP Labs India",
      duration: "April 2018 - October 2021",
      location: "Bangalore",
      iconKey: "database",
      iconColor: "bg-yellow-600 text-white",
      description:
        "Managed multi-cloud infrastructure operations across AWS, GCP, Alibaba Cloud, and SAP Converged Cloud, ensuring 99.9% uptime.",
      responsibilities: [
        "Led 5+ full-scale data center builds across SAP Converged Cloud, AliCloud, AWS, and GCP",
        "Coached and developed junior engineers on cloud operations, Terraform automation, and incident management",
        "Built automation pipelines with Chef and Ansible, reducing deployment errors by 40%",
        "Performed SLES migrations (11 → 15), reducing operational risks by 20%",
        "Provisioned dev environments across Azure, GCP, AWS, AliCloud, cutting onboarding time by 50%",
      ],
      technologies: [
        "AWS",
        "GCP",
        "Alibaba Cloud",
        "SAP Converged Cloud",
        "OpenStack",
        "Chef",
        "Ansible",
        "Linux",
        "Nagios",
        "Terraform",
      ],
    },
    {
      title: "System Engineer",
      company: "Tech Mahindra Limited",
      duration: "June 2014 - December 2016",
      location: "Chandigarh",
      iconKey: "server",
      iconColor: "bg-purple-600 text-white",
      description:
        "Automated and optimized UNIX and database scripts/processes, improving operational efficiency and reducing manual interventions by ~25%.",
      responsibilities: [
        "Led client requirement gathering and managed L2/L3 production support",
        "Administered Linux-based firewalls, handling rule-based access and intrusion detection",
        "Configured YUM, FTP, and NFS servers for automated deployments, reducing setup time by ~40%",
      ],
      technologies: ["Linux", "UNIX", "Shell Scripting", "Firewalls", "NFS", "FTP"],
    },
  ],
  skillsMeta: {
    title: "Technical Expertise",
    subtitle: "Comprehensive technology stack and leadership skills",
  },
  skillCategories: [
    {
      title: "Cloud Platforms",
      iconKey: "cloud",
      color: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
      badgeColor: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
      skills: [
        "AWS",
        "Microsoft Azure",
        "Google Cloud Platform",
        "Alibaba Cloud",
        "SAP Converged Cloud",
        "OpenStack",
      ],
    },
    {
      title: "Containerization & Orchestration",
      iconKey: "box",
      color: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
      badgeColor: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
      skills: ["Kubernetes", "AKS", "Docker", "Helm"],
    },
    {
      title: "Infrastructure as Code",
      iconKey: "code",
      color: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
      badgeColor: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300",
      skills: ["Terraform", "Crossplane", "Ansible", "Chef", "HashiCorp Vault", "HashiCorp Boundary"],
    },
    {
      title: "CI/CD & GitOps",
      iconKey: "refreshCw",
      color: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
      badgeColor: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300",
      skills: ["GitHub Actions", "Flux CD", "Argo CD", "Spinnaker"],
    },
    {
      title: "Monitoring & Observability",
      iconKey: "barChart3",
      color: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
      badgeColor: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
      skills: ["Prometheus", "Grafana", "Komoplane", "Helm Dashboard", "Capacitor UI", "Nagios"],
    },
    {
      title: "Programming & Development",
      iconKey: "terminal",
      color: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400",
      badgeColor: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300",
      skills: ["Go", "Java Microservices", "Spring Boot", "Shell Scripting", "Automation"],
    },
    {
      title: "Linux & Infrastructure",
      iconKey: "server",
      color: "bg-gray-100 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400",
      badgeColor: "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-300",
      skills: ["Linux/Unix", "DNS", "LDAP", "Apache", "NFS", "Object Storage"],
    },
    {
      title: "Leadership & Management",
      iconKey: "users",
      color: "bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400",
      badgeColor: "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300",
      skills: [
        "People Management",
        "Team Leadership",
        "Coaching",
        "Product Development Lifecycle",
        "Incident Management",
        "Release Strategies",
        "Cross-Functional Collaboration",
        "Agile",
      ],
    },
  ],
  projectsMeta: {
    title: "Selected case studies",
    subtitle:
      "Problem → approach → measurable outcomes. Infrastructure and platform work at the intersection of reliability, cost, and team velocity.",
  },
  caseStudies: [
    {
      id: "maersk-platform",
      title: "Multi-cloud platform & GitOps at enterprise scale",
      org: "A.P. Moller – Maersk",
      role: "Senior Platform Engineer",
      iconKey: "cloud",
      tags: ["AWS", "Azure", "AKS", "Terraform", "Crossplane", "Flux CD", "GitHub Actions"],
      problem:
        "Distributed teams needed consistent, auditable infrastructure delivery across AWS and Azure while supporting 50+ microservices and reducing configuration drift.",
      approach:
        "Defined a GitOps-first operating model with Flux CD, reusable Terraform modules, and Crossplane CRDs. Standardized CI/CD on GitHub Actions and embedded observability (Prometheus, Grafana, Komoplane) into the platform.",
      results: [
        ">90% reduction in configuration drift after GitOps rollout",
        "~40% less manual deployment effort",
        "~35% lower MTTR with unified dashboards and tooling",
        "20+ Terraform modules / Crossplane patterns reused across teams",
      ],
      lessons:
        "Platform wins come from paved roads and guardrails—not one-off heroics. Investing in composable IaC and clear team contracts pays off faster than chasing perfect abstractions.",
    },
    {
      id: "salesforce-cost",
      title: "Cloud cost optimization without sacrificing reliability",
      org: "Salesforce India",
      role: "Senior Member (Technical Staff)",
      iconKey: "lineChart",
      tags: ["AWS", "Kubernetes", "EC2", "Spinnaker", "Helm", "Grafana"],
      problem:
        "Rising AWS spend and inconsistent deployment practices slowed releases for Java microservices on Kubernetes while leadership needed predictable costs.",
      approach:
        "Led rightsizing and workload placement reviews, built opinionated CI/CD with Docker, Helm, GitHub Actions, and Flux CD, and hardened Spinnaker pipelines to improve success rates.",
      results: [
        "$500K+ annual savings from AWS rightsizing and efficiency work",
        "~40% faster deployment cycles",
        ">95% Spinnaker pipeline success rate",
        "~20% MTTR improvement with better Grafana / Prometheus coverage",
      ],
      lessons:
        "Cost and reliability are the same problem at different time scales—visibility, ownership, and small batch releases beat big-bang optimization projects.",
    },
    {
      id: "sap-multicloud",
      title: "Multi-cloud operations & data center scale builds",
      org: "SAP Labs India",
      role: "DevOps Engineer",
      iconKey: "shield",
      tags: ["AWS", "GCP", "Alibaba Cloud", "OpenStack", "Chef", "Ansible", "Terraform"],
      problem:
        "Global product lines required repeatable builds across SAP Converged Cloud, public clouds, and on-prem footprints—with strong operational discipline and junior engineer growth.",
      approach:
        "Led 5+ full-scale data center builds, automated provisioning with Chef, Ansible, and Terraform, and standardized observability and incident practices across regions.",
      results: [
        "99.9% uptime targets maintained across multi-cloud estates",
        "~40% fewer deployment errors via automation",
        "~50% faster developer onboarding for new environments",
        "Coached engineers on cloud ops, IaC, and incident response",
      ],
      lessons:
        "At scale, documentation, runbooks, and teaching are as important as the automation itself—otherwise you rebuild the same system on every rotation.",
    },
  ],
  openSourceMeta: {
    badge: "Open source & public work",
    title: "Code & craft in public",
    subtitle:
      "I treat GitHub as a companion to this site—real repos, real automation, and the same rigor I bring to production platforms.",
  },
  openSourceCards: [
    {
      title: "GitHub profile",
      description:
        "Infrastructure-minded projects, experiments, and contributions—Terraform, Kubernetes manifests, automation scripts, and tooling.",
      iconKey: "github",
      href: "https://github.com/unplugged-kk",
      cta: "View GitHub",
    },
    {
      title: "Reusable patterns",
      description:
        "Modular Terraform modules, Helm charts, and GitOps layouts you can fork for your own environments (aligns with how I build at work: composable, documented, tested).",
      iconKey: "boxes",
      href: "https://github.com/unplugged-kk?tab=repositories",
      cta: "Browse repositories",
    },
    {
      title: "Automation & CLIs",
      description:
        "Small utilities and pipelines that reduce toil—because platform engineering is as much about developer experience as it is about clusters.",
      iconKey: "terminal",
      href: "https://github.com/unplugged-kk?tab=repositories&q=&type=source",
      cta: "Explore code",
    },
  ],
  blogMeta: {
    title: "Writing & thought leadership",
    intro:
      "Long-form posts on platform strategy, incidents, and leadership are in progress. Meanwhile, you can follow shorter updates and professional context on LinkedIn—or reach out directly.",
    cardTitle: "Blog coming soon",
  },
  achievementsMeta: {
    title: "Impact & Certifications",
    subtitle: "18+ Professional Certifications and Measurable Business Impact",
    impactHeading: "Key Business Impact",
    certsHeading: "Professional Certifications (18+)",
    leadershipHeading: "Leadership Highlights",
  },
  certifications: [
    {
      category: "Kubernetes & Containers",
      iconKey: "server",
      color: "bg-blue-600",
      certs: ["Certified Kubernetes Administrator (CKA)"],
    },
    {
      category: "HashiCorp",
      iconKey: "lock",
      color: "bg-purple-600",
      certs: ["Terraform Certified Associate", "Vault Certified Associate"],
    },
    {
      category: "Microsoft Azure",
      iconKey: "cloud",
      color: "bg-sky-600",
      certs: [
        "Azure Fundamentals AZ-900",
        "Azure Administrator AZ-103",
        "Azure Security Engineer AZ-500",
        "Microsoft Certified Trainer (MCT)",
      ],
    },
    {
      category: "Google Cloud",
      iconKey: "cloud",
      color: "bg-red-600",
      certs: [
        "Professional Cloud Architect",
        "Professional Cloud Developer",
        "Associate Cloud Engineer",
        "Professional Network Engineer",
        "Professional Security Engineer",
      ],
    },
    {
      category: "Alibaba Cloud",
      iconKey: "cloud",
      color: "bg-orange-600",
      certs: ["Cloud Computing Associate", "Cloud Security Associate"],
    },
    {
      category: "Linux & Security",
      iconKey: "shield",
      color: "bg-green-600",
      certs: ["RHCSA", "RHCE on RHEL 7.0", "Certified in Cybersecurity (CC) by ISC2", "ITILv3/4 Foundation"],
    },
  ],
  impactMetrics: [
    {
      iconKey: "dollarSign",
      value: "$500K+",
      label: "Annual Cost Savings",
      description: "AWS rightsizing initiative",
    },
    {
      iconKey: "trendingUp",
      value: "95%",
      label: "On-Time Delivery",
      description: "Team feature delivery rate",
    },
    {
      iconKey: "server",
      value: "50+",
      label: "Microservices",
      description: "Supported workloads",
    },
    {
      iconKey: "cloud",
      value: "5+",
      label: "Data Centers",
      description: "Full-scale builds delivered",
    },
  ],
  leadershipHighlights: [
    {
      title: "Team Leadership",
      body: "Managed teams of 5-7 engineers across multiple time zones",
      detail:
        "Full product development lifecycle ownership including design, implementation, observability, and incident management",
      borderClass: "border-l-blue-500",
    },
    {
      title: "Engineering Coaching",
      body: "Built individualized growth plans for engineers",
      detail: "Coached on product thinking, software engineering quality, and DevOps best practices",
      borderClass: "border-l-green-500",
    },
    {
      title: "Cross-Functional Partnership",
      body: "Partnered with Product, Security, and Platform teams",
      detail: "Drove 2 successful enterprise-wide platform rollouts aligned with business objectives",
      borderClass: "border-l-purple-500",
    },
    {
      title: "Technical Innovation",
      body: "Guided PoCs for emerging tools and architectures",
      detail: "Influenced long-term multi-cloud platform strategy and technical decision-making",
      borderClass: "border-l-orange-500",
    },
  ],
  contact: {
    sectionTitle: "Get In Touch",
    sectionIntro:
      "I'm always interested in discussing new opportunities, innovative projects, or collaboration possibilities in infrastructure engineering and platform leadership.",
    email: "kishore.kumar.behera@protonmail.com",
    emailDisplay: "kishore.kumar.behera@protonmail.com",
    phoneDisplay: "+91-8763496629",
    phoneTel: "+918763496629",
    linkedinUrl: "https://linkedin.com/in/kishorekumarbehera",
    emailJsToEmail: "kishore.kumar.behera@protonmail.com",
  },
};
