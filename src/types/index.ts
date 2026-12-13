export interface IAdmin {
  _id?: string;
  email: string;
  password?: string;
  name: string;
  role: "admin";
  lastLoginAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export type ProjectCategory =
  | "Shopify Development"
  | "MERN Stack"
  | "Next.js Applications"
  | "Frontend Development"
  | "AI-Powered Applications";

export interface IProject {
  _id?: string;
  title: string;
  slug: string;
  description: string;
  shortDescription?: string;
  category: ProjectCategory;
  technologies: string[];
  coverImage?: string;
  coverImagePublicId?: string;
  screenshots?: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
  clientRepoUrl?: string;
  serverRepoUrl?: string;
  isFeatured: boolean;
  displayOrder: number;
  isPublished: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export type SkillCategory =
  | "Frontend Development"
  | "Backend Development"
  | "Database"
  | "Shopify Development"
  | "Tools & Technologies"
  | "AI & Automation";

export interface ISkill {
  _id?: string;
  name: string;
  category: SkillCategory;
  icon?: string;
  proficiencyLevel?: string;
  displayOrder: number;
  isEnabled: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IExperience {
  _id?: string;
  title: string;
  company: string;
  employmentType?: string;
  location?: string;
  startDate: string;
  endDate?: string;
  isCurrentRole: boolean;
  responsibilities: string[];
  technologies: string[];
  displayOrder: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IEducation {
  _id?: string;
  degree: string;
  institution: string;
  location?: string;
  startYear?: string;
  endYear?: string;
  isCurrentlyStudying: boolean;
  result?: string;
  description?: string;
  displayOrder: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IService {
  _id?: string;
  title: string;
  description: string;
  icon?: string;
  features: string[];
  displayOrder: number;
  isPublished: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ITestimonial {
  _id?: string;
  clientName: string;
  designation?: string;
  company?: string;
  quote: string;
  clientPhoto?: string;
  clientPhotoPublicId?: string;
  rating?: number;
  displayOrder: number;
  isPublished: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IContactMessage {
  _id?: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  isRead: boolean;
  isArchived?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export type AIJourneyCategory =
  | "AI Applications"
  | "AI Agent Workflows"
  | "API Integrations"
  | "Intelligent Automation"
  | "Experiments & Research";

export interface IAIJourney {
  _id?: string;
  title: string;
  description: string;
  category: AIJourneyCategory;
  technologies: string[];
  imageUrl?: string;
  imagePublicId?: string;
  externalLink?: string;
  date: string;
  isPublished: boolean;
  displayOrder: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IWebsiteSettings {
  _id?: string;
  siteTitle: string;
  siteDescription: string;
  headline: string;
  subheadline: string;
  shortBio: string;
  fullBio: string;
  profileImage?: string;
  profileImagePublicId?: string;
  location: string;
  email: string;
  phone?: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl?: string;
  isAvailableForHire: boolean;
  availabilityStatusText: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
  sectionVisibility: {
    about: boolean;
    skills: boolean;
    experience: boolean;
    education: boolean;
    projects: boolean;
    services: boolean;
    aiJourney: boolean;
    testimonials: boolean;
    contact: boolean;
  };
  updatedAt?: Date;
}

export interface SessionPayload {
  sub: string;
  email: string;
  name: string;
  role: "admin";
}
