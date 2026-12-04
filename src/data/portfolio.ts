import rawContent from "../../content.json";

export interface HeroTag {
  text: string;
  top: number;
  left: number;
  tilt: number;
  stackOffset: number;
  delay: number;
}

export interface AboutBadge {
  text: string;
  rotate: number;
}

export interface InternshipItem {
  role: string;
  organization: string;
  badge: string;
  resumeMeta: string;
  highlights: string[];
}

export interface ProjectEntry {
  title: string;
  year: string;
  tags: string[];
  stackLine: string;
  description: string;
  url: string;
  liveUrl?: string;
  impact?: string;
  colSpan: number;
  rowSpan: number;
  isLarge?: boolean;
  problemSolution?: {
    problem: string;
    solution: string;
  };
  resumeBullets: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ToolItem {
  name: string;
  abbr: string;
  img: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  periodBadge: string;
  statusBadge: string;
  resumeMeta: string;
}

export interface AchievementEntry {
  title: string;
  detail: string;
  url?: string;
  linkLabel?: string;
}

export interface PortfolioContent {
  profile: {
    name: string;
    headline: string;
    title: string;
    location: string;
    phone: string;
    phoneHref: string;
    email: string;
    gmailComposeUrl: string;
    githubUsername: string;
    githubUrl: string;
    linkedinUrl: string;
    leetcodeUrl: string;
    resumeDocxPath: string;
    resumeDownloadFilename: string;
    heroSubtitle: string;
    heroBioPrefix: string;
    heroBioHighlight: string;
    heroBioSuffix: string;
    resumeSummary: string;
    shippedCountLabel: string;
  };
  heroTags: HeroTag[];
  aboutParagraphs: string[];
  aboutBadges: AboutBadge[];
  internships: InternshipItem[];
  featuredProject: ProjectEntry;
  projects: ProjectEntry[];
  skillGroups: SkillGroup[];
  marqueeTools: ToolItem[];
  education: EducationEntry[];
  certifications: string[];
  achievements: AchievementEntry[];
}

/**
 * Re-exports validated portfolio data sourced from root `content.json`.
 * Edit `content.json` directly or run `npm run manage` to add, edit, or remove items.
 */
const content = rawContent as PortfolioContent;

export const PROFILE = content.profile;
export const HERO_TAGS = content.heroTags;
export const ABOUT_PARAGRAPHS = content.aboutParagraphs;
export const ABOUT_BADGES = content.aboutBadges;
export const INTERNSHIPS = content.internships;
export const FEATURED_PROJECT = content.featuredProject;
export const PROJECTS = content.projects;
export const SKILL_GROUPS = content.skillGroups;
export const MARQUEE_TOOLS = content.marqueeTools;
export const EDUCATION = content.education;
export const CERTIFICATIONS = content.certifications;
export const ACHIEVEMENTS = content.achievements;
