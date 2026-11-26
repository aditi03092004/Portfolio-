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

/**
 * EDITABLE ACHIEVEMENTS DATA
 * To add images: place your certificate or event photos in `public/images/achievements/`
 * and set `certificateImage: "/images/achievements/filename.jpg"`.
 */
export const achievementsData: AchievementItem[] = [
  {
    id: "vsm-nipani-first",
    eventName: "National-Level 24-Hour Hackathon (Event Name Editable)",
    isEventNamePlaceholder: true,
    competitionLevel: "National",
    positionAchieved: "1st Place",
    eventLocation: "VSM College, Nipani, Karnataka",
    datePlaceholder: "Date: To be added from certificate",
    eventDescription:
      "Secured First Place in a national-level 24-hour hackathon hosted at VSM College, Nipani.",
    certificateImage: null,
    eventPhoto: null,
    verificationNote:
      "Add exact event title, date, certificate scan, and team/event photo.",
  },
  {
    id: "bellary-ideathon-second",
    eventName: "National-Level 24-Hour Ideathon (Event Name Editable)",
    isEventNamePlaceholder: true,
    competitionLevel: "National",
    positionAchieved: "2nd Place",
    eventLocation: "Bellary, Karnataka",
    datePlaceholder: "Date: To be added from certificate",
    eventDescription:
      "Achieved Second Place in a national-level 24-hour ideathon held at Bellary.",
    certificateImage: null,
    eventPhoto: null,
    verificationNote:
      "Add exact event title, host institution, date, and certificate image.",
  },
  {
    id: "vdit-hackathon-third",
    eventName: "National-Level 24-Hour Hackathon / HackSprint 2.0 (Verify Match)",
    isEventNamePlaceholder: true,
    competitionLevel: "National",
    positionAchieved: "3rd Place",
    eventLocation: "VDIT (Vishwanathrao Deshpande Institute of Technology)",
    datePlaceholder: "Date: To be added from certificate",
    eventDescription:
      "Secured Third Place in a national-level 24-hour hackathon at VDIT. HackSprint 2.0 recognition is noted here to be matched against the VDIT certificate before displaying separately.",
    certificateImage: null,
    eventPhoto: null,
    verificationNote:
      "Match HackSprint 2.0 recognition with VDIT certificate before splitting into a separate card.",
  },
  {
    id: "jcer-intercollege-wins",
    eventName: "Four Inter-College Hackathon Wins at JCER",
    isEventNamePlaceholder: true,
    competitionLevel: "Inter-College",
    positionAchieved: "4 Wins (Individual Ranks Editable)",
    isPositionPlaceholder: true,
    eventLocation: "Jain College of Engineering, Belagavi",
    datePlaceholder: "Dates: To be added from certificates",
    eventDescription:
      "Won four inter-college hackathon competitions hosted at Jain College of Engineering. Individual event names, dates, and exact ranks are kept editable until verified from certificates.",
    certificateImage: null,
    eventPhoto: null,
    verificationNote:
      "Can be expanded into 4 individual cards once each event name, date, and rank is confirmed.",
  },
  {
    id: "hackforge-jarvis",
    eventName: "Hackforge Recognition — Jarvis Voice Assistant",
    isEventNamePlaceholder: true,
    competitionLevel: "Recognition",
    positionAchieved: "Verified Recognition (Rank Editable)",
    isPositionPlaceholder: true,
    eventLocation: "Location: To be added from certificate",
    datePlaceholder: "Date: To be added from certificate",
    eventDescription:
      "Hackathon recognition associated with the Jarvis Voice Assistant project. Exact event details and rank to be populated from the official certificate.",
    certificateImage: null,
    eventPhoto: null,
    associatedProject: "jarvis-voice-assistant",
    verificationNote: "Add certificate image and exact recognition title.",
  },
  {
    id: "cybersecurity-hackathon",
    eventName: "Cybersecurity Hackathon Recognition (Kavach / RakshaKavach)",
    isEventNamePlaceholder: true,
    competitionLevel: "Recognition",
    positionAchieved: "Recognition (Details Editable)",
    isPositionPlaceholder: true,
    eventLocation: "Location: To be added from certificate",
    datePlaceholder: "Date: To be added from certificate",
    eventDescription:
      "Cybersecurity hackathon recognition related to digital banking security concepts. Exact event name, level, and rank to be added from certificates.",
    certificateImage: null,
    eventPhoto: null,
    associatedProject: "kavach-rakshakavach",
    verificationNote: "Add certificate image and exact event details.",
  },
];
