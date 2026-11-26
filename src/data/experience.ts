import { parsePortfolioContent } from "../lib/parsePortfolioContent";

export type ExperienceType =
  | "Completed Internship"
  | "Internship Offer"
  | "Selection"
  | "Virtual Simulation"
  | "Placeholder";

export interface ExperienceItem {
  id: string;
  internshipName: string;
  organization: string;
  role: string;
  duration: string;
  type: ExperienceType;
  responsibilities: string[];
  technologies: string[];
  certificateUrl: string | null;
  isPlaceholder?: boolean;
}

export const { experienceData } = parsePortfolioContent();
