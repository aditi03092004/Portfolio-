import { parsePortfolioContent } from "../lib/parsePortfolioContent";

export interface ResearchPublication {
  id: string;
  paperTitle: string;
  isTitlePlaceholder: boolean;
  journalName: string;
  publicationDate: string;
  isDatePlaceholder: boolean;
  volumeIssueDoi: string;
  isDoiPlaceholder: boolean;
  relatedProjectSlug: string;
  abstract: string;
  researchProblem: string;
  proposedSolution: string;
  researchContributions: string[];
  pdfUrl: string;
  isPdfPlaceholder: boolean;
  certificateImage: string | null;
}

export const { researchData } = parsePortfolioContent();
