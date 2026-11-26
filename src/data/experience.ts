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

/**
 * EDITABLE EXPERIENCE & INTERNSHIPS DATA
 * Keep offers, selections, virtual simulations, and completed internships clearly distinguished.
 * Replace the template entry below with verified experience when ready.
 */
export const experienceData: ExperienceItem[] = [
  {
    id: "verified-internship-template",
    internshipName: "Add Verified Internship / Program Title",
    organization: "Organization Name (Editable)",
    role: "Your Role (e.g., Software Development Intern)",
    duration: "Start Date – End Date (Editable)",
    type: "Placeholder",
    responsibilities: [
      "Only verified internships, offers, selections, or simulations should be listed here.",
      "Use the `type` field to clearly distinguish between 'Completed Internship', 'Internship Offer', 'Selection', and 'Virtual Simulation'.",
    ],
    technologies: ["React.js", "Python", "PostgreSQL"],
    certificateUrl: null,
    isPlaceholder: true,
  },
];
