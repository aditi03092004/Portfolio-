import { parsePortfolioContent } from "../lib/parsePortfolioContent";

export interface ArchitectureNode {
  title: string;
  subtitle?: string;
  tag?: "Implemented" | "Proposed" | "Core";
}

export interface ArchitectureLayer {
  layerName: string;
  nodes: ArchitectureNode[];
}

export interface ProjectDetail {
  slug: string;
  title: string;
  subtitle: string;
  objective?: string;
  category: string;
  statusLabel: string;
  summary: string;
  problemStatement: string;
  proposedSolution: string;
  implementedFeatures: string[];
  proposedFeatures?: string[];
  architectureHighlights: string[];
  architectureDiagram: ArchitectureLayer[];
  myContributions: string[];
  contributionsEditableNote?: string;
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
  achievementRecognition?: string;
  metricsLabel?: string;
  screenshots: {
    caption: string;
    imageUrl: string | null;
  }[];
}

export const { projectsData } = parsePortfolioContent();
