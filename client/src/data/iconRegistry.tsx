import type { LucideIcon } from "lucide-react";
import {
  Award,
  BarChart3,
  Box,
  Cloud,
  Code,
  Database,
  DollarSign,
  Github,
  GraduationCap,
  LineChart,
  Lock,
  RefreshCw,
  Server,
  Shield,
  Ship,
  Terminal,
  TrendingUp,
  Users,
  Boxes,
} from "lucide-react";

const experienceIcons = {
  ship: Ship,
  cloud: Cloud,
  database: Database,
  server: Server,
} as const;

const caseStudyIcons = {
  cloud: Cloud,
  lineChart: LineChart,
  shield: Shield,
} as const;

const skillIcons = {
  cloud: Cloud,
  box: Box,
  code: Code,
  refreshCw: RefreshCw,
  barChart3: BarChart3,
  terminal: Terminal,
  server: Server,
  users: Users,
} as const;

const certIcons = {
  server: Server,
  lock: Lock,
  cloud: Cloud,
  shield: Shield,
} as const;

const metricIcons = {
  dollarSign: DollarSign,
  trendingUp: TrendingUp,
  server: Server,
  cloud: Cloud,
} as const;

const openSourceIcons = {
  github: Github,
  boxes: Boxes,
  terminal: Terminal,
} as const;

export type ExperienceIconKey = keyof typeof experienceIcons;
export type CaseStudyIconKey = keyof typeof caseStudyIcons;
export type SkillIconKey = keyof typeof skillIcons;
export type CertIconKey = keyof typeof certIcons;
export type MetricIconKey = keyof typeof metricIcons;
export type OpenSourceIconKey = keyof typeof openSourceIcons;

export function getExperienceIcon(key: ExperienceIconKey): LucideIcon {
  return experienceIcons[key] ?? Cloud;
}

export function getCaseStudyIcon(key: CaseStudyIconKey): LucideIcon {
  return caseStudyIcons[key] ?? Cloud;
}

export function getSkillIcon(key: SkillIconKey): LucideIcon {
  return skillIcons[key] ?? Cloud;
}

export function getCertIcon(key: CertIconKey): LucideIcon {
  return certIcons[key] ?? Server;
}

export function getMetricIcon(key: MetricIconKey): LucideIcon {
  return metricIcons[key] ?? Cloud;
}

export function getOpenSourceIcon(key: OpenSourceIconKey): LucideIcon {
  return openSourceIcons[key] ?? Github;
}

export { Award, GraduationCap };
