export type ProjectStatus =
  | "Production"
  | "Open Source"
  | "In Development"
  | "Beta"
  | "Internal";

export interface CitationNote {
  id: number;
  label: string;
  source: string;
  detail: string;
  org: string;
}

export interface ProfileLink {
  label: string;
  href: string;
  handle?: string;
  external?: boolean;
}

export interface ProfileMetric {
  value: string;
  label: string;
  sublabel: string;
  citationId?: number;
}

export interface ProfileConfig {
  name: string;
  firstName: string;
  lastName: string;
  monogram: string;
  headline: string;
  roles: string[];
  summary: string;
  locationBase: string;
  locationCurrent: string;
  coordinatesBase: string;
  coordinatesCurrent: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
  githubSecondaryUrl: string;
  /** Optional path under /public (e.g. "/resume.pdf") to enable direct Download CV buttons. */
  resumeUrl?: string;
  availability: string;
  metrics: ProfileMetric[];
  links: ProfileLink[];
}

export interface PipelineStage {
  id: string;
  index: string;
  label: string;
  shortRole: string;
  tech: string[];
  description: string;
  decision: string;
  artifactSnippet?: string;
}

export interface ArchitecturePipeline {
  id: string;
  tabLabel: string;
  title: string;
  orgTag: string;
  summary: string;
  stages: PipelineStage[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectSpecBlock {
  title: string;
  language: "json" | "text";
  code: string;
}

export type WorkFilterTag =
  | "All"
  | "RAG / Retrieval"
  | "Multi-Agent"
  | "Full-Stack"
  | "Open Source";

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  organization: string;
  period: string;
  status: ProjectStatus;
  featured: boolean;
  domain: string;
  tags: Exclude<WorkFilterTag, "All">[];
  summary: string;
  problem: string;
  approach: string[];
  decisions: { title: string; rationale: string }[];
  outcomes: string[];
  metrics: ProjectMetric[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  spec?: ProjectSpecBlock;
}

export interface SecondaryWorkItem {
  id: string;
  index: string;
  title: string;
  org: string;
  year: string;
  status: ProjectStatus;
  tags: Exclude<WorkFilterTag, "All">[];
  summary: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  details: string[];
}

export interface CapabilityPillar {
  index: string;
  title: string;
  tagline: string;
  points: string[];
  anchorTools: string[];
}

export interface ExperienceRole {
  id: string;
  index: string;
  organization: string;
  orgShort: string;
  companyUrl?: string;
  role: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlights: {
    lead: string;
    detail: string;
    citationId?: number;
  }[];
  stack: string[];
}

export interface SkillGroup {
  index: string;
  category: string;
  items: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  score: string;
  certifications: { title: string; issuer: string; year: string }[];
  languages: string[];
}

export interface GroundedQAEntry {
  id: string;
  question: string;
  category: string;
  answer: string;
  citationIds: number[];
  relatedProjectId?: string;
  keywords: string[];
}
