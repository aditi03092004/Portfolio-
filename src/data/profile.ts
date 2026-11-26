import { parsePortfolioContent } from "../lib/parsePortfolioContent";

export interface EducationItem {
  degree: string;
  branch: string;
  institution: string;
  location: string;
  graduationYear: string;
  status: string;
  highlights: string[];
}

export interface ProfileData {
  name: string;
  headline: string;
  subHeadline: string;
  heroBio: string;
  aboutParagraphs: string[];
  aboutHighlights: { label: string; value: string; note?: string }[];
  education: EducationItem;
  contact: {
    email: string;
    isEmailPlaceholder: boolean;
    location: string;
    githubUrl: string;
    isGithubPlaceholder: boolean;
    linkedinUrl: string;
    isLinkedinPlaceholder: boolean;
    resumeUrl: string;
    isResumePlaceholder: boolean;
  };
}

export const { profileData } = parsePortfolioContent();
