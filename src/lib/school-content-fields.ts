import { site } from "./site";

export const facultyGroups = {
  leadership: "Leadership",
  "middle-high": "Middle and high school",
  primary: "Primary and early years",
  support: "School support",
} as const;

export type FacultyGroup = keyof typeof facultyGroups;
export type ProfileSection = "management" | "faculty";

export const aboutFields = {
  story: { label: "School story", limit: 3000 },
  vision: { label: "Vision", limit: 1200 },
  mission: { label: "Mission", limit: 1200 },
} as const;

export const defaultAbout = {
  story: `The ${site.trustName} runs the school in Pakkana for families from the nearby villages and tea estates. The school’s motto, “${site.tagline},” reflects its focus on learning and character.`,
  vision: "Help every child grow into a capable, kind, and confident citizen.",
  mission: "Give children in the Nilgiris an English-medium education in a caring school community.",
};

export type AboutCopy = typeof defaultAbout;
export type SchoolProfile = {
  id: string;
  name: string;
  role: string;
  qualification: string;
  bio: string;
  photo_url: string | null;
  faculty_group: FacultyGroup | null;
};
export type StaffProfile = SchoolProfile & { display_order: number; published: boolean; revision: string };

export const profileFields = "id, name, role, qualification, bio, photo_url, faculty_group";
export const schoolContentTag = "school-content";
