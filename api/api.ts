import data from "./api.json";

export type EntryType = "work" | "academic";

export type ProjectLink = {
  label: string;
  url: string;
};

export type ImageLink = {
  caption: string;
  url: string;
};

export type Experience = {
  title: string;
  organization: string;
  type: EntryType;
  private?: boolean; // shows a "Private · NDA" badge
  location: string;
  start_date: string; // "YYYY-MM"
  end_date: string; // "YYYY-MM"
  accomplishments: string[];
  project_links: ProjectLink[];
  image_links: ImageLink[];
  technologies: string[];
};

export type Project = {
  title: string;
  organization: string;
  type: EntryType;
  location: string;
  start_date: string; // "YYYY-MM"
  end_date: string; // "YYYY-MM"
  description: string;
  responsibilities: string[];
  technologies: string[];
};

export type Contact = {
  email_username: string; // the part before the @
};

export type Api = {
  contact: Contact;
  experience: Experience[];
  projects: Project[];
};

// JSON imports infer `type` as plain string, so narrow it to EntryType here.
const api = data as Api;

export default api;
