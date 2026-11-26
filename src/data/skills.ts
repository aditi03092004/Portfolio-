import { parsePortfolioContent } from "../lib/parsePortfolioContent";

export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export const { skillCategories } = parsePortfolioContent();
