import { parsePortfolioContent } from "../lib/parsePortfolioContent";

export type AchievementLevel = "National" | "Inter-College" | "Recognition";

export interface AchievementItem {
  id: string;
  eventName: string;
  isEventNamePlaceholder?: boolean;
  competitionLevel: AchievementLevel;
  positionAchieved: string;
  isPositionPlaceholder?: boolean;
  eventLocation: string;
  datePlaceholder: string;
  eventDescription: string;
  certificateImage: string | null;
  eventPhoto: string | null;
  verificationNote?: string;
  associatedProject?: string;
}

export const { achievementsData } = parsePortfolioContent();
