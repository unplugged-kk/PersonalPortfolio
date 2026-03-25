import type {
  CaseStudyIconKey,
  CertIconKey,
  ExperienceIconKey,
  MetricIconKey,
  OpenSourceIconKey,
  SkillIconKey,
} from "./iconRegistry";

export type NavItem = { href: string; label: string };

export type SeoMeta = {
  siteUrl: string;
  title: string;
  description: string;
  keywords: string;
  ogImagePath: string;
  jsonLd: {
    jobTitle: string;
    knowsAbout: string[];
  };
};

export type Profile = {
  fullName: string;
  navBrand: string;
  footerName: string;
  footerTagline: string;
  imageAlt: string;
  githubUrl: string;
};

export type Hero = {
  availabilityBadge: string;
  namePrimary: string;
  nameAccent: string;
  headline: string;
  /** Use **word** for bold segments */
  summary: string;
  resumePath: string;
};

export type About = {
  title: string;
  intro: string;
  currentRoleTitle: string;
  currentRoleBody: string;
  keyAchievements: string[];
  competencies: string[];
  educationTitle: string;
  educationBody: string;
  leadershipTitle: string;
  leadershipBody: string;
};

export type ExperienceSectionMeta = {
  title: string;
  subtitle: string;
};

export type ExperienceEntry = {
  title: string;
  company: string;
  duration: string;
  location: string;
  iconKey: ExperienceIconKey;
  iconColor: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
};

export type SkillCategory = {
  title: string;
  iconKey: SkillIconKey;
  color: string;
  badgeColor: string;
  skills: string[];
};

export type SkillsSectionMeta = {
  title: string;
  subtitle: string;
};

export type CaseStudy = {
  id: string;
  title: string;
  org: string;
  role: string;
  iconKey: CaseStudyIconKey;
  tags: string[];
  problem: string;
  approach: string;
  results: string[];
  lessons: string;
};

export type ProjectsSectionMeta = {
  title: string;
  subtitle: string;
};

export type OpenSourceCard = {
  title: string;
  description: string;
  iconKey: OpenSourceIconKey;
  href: string;
  cta: string;
};

export type OpenSourceSectionMeta = {
  badge: string;
  title: string;
  subtitle: string;
};

export type BlogSectionMeta = {
  title: string;
  intro: string;
  cardTitle: string;
};

export type CertificationGroup = {
  category: string;
  iconKey: CertIconKey;
  color: string;
  certs: string[];
};

export type ImpactMetric = {
  iconKey: MetricIconKey;
  value: string;
  label: string;
  description: string;
};

export type LeadershipHighlight = {
  title: string;
  body: string;
  detail: string;
  borderClass: string;
};

export type AchievementsSectionMeta = {
  title: string;
  subtitle: string;
  impactHeading: string;
  certsHeading: string;
  leadershipHeading: string;
};

export type Contact = {
  sectionTitle: string;
  sectionIntro: string;
  email: string;
  emailDisplay: string;
  phoneDisplay: string;
  phoneTel: string;
  linkedinUrl: string;
  /** Used in EmailJS template and mailto fallback */
  emailJsToEmail: string;
};

export type SiteContent = {
  navItems: NavItem[];
  seo: SeoMeta;
  profile: Profile;
  hero: Hero;
  about: About;
  experienceMeta: ExperienceSectionMeta;
  experience: ExperienceEntry[];
  skillsMeta: SkillsSectionMeta;
  skillCategories: SkillCategory[];
  projectsMeta: ProjectsSectionMeta;
  caseStudies: CaseStudy[];
  openSourceMeta: OpenSourceSectionMeta;
  openSourceCards: OpenSourceCard[];
  blogMeta: BlogSectionMeta;
  achievementsMeta: AchievementsSectionMeta;
  certifications: CertificationGroup[];
  impactMetrics: ImpactMetric[];
  leadershipHighlights: LeadershipHighlight[];
  contact: Contact;
};

/** Partial patch written by scripts/sync-resume-from-pdf.mjs */
export type ResumeContentPatch = Partial<{
  profile: Partial<Profile>;
  hero: Partial<Hero>;
  about: Partial<About>;
  experienceMeta: Partial<ExperienceSectionMeta>;
  /** Rows may omit iconColor etc.; siteContent.ts merges with defaults */
  experience: Partial<ExperienceEntry>[];
  contact: Partial<Contact>;
  seo: Partial<SeoMeta>;
  skillsMeta: Partial<SkillsSectionMeta>;
  skillCategories: SkillCategory[];
}>;
