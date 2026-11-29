export const site = {
  name: "IMS Matriculation High School",
  short: "IMS School",
  place: "Pakkana, The Nilgiris",
  tagline: "Educating hearts and minds",
  trustName: "IMS Educational and Charitable Trust",
  trustTagline: "Empowering Minds, Enriching Communities",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/notices", label: "Notices" },
  { href: "/contact", label: "Contact" },
] as const;

export const admissionSteps = [
  {
    title: "Ask about admissions",
    text: "Contact the school office to ask about available classes, eligibility, and how to get an application form.",
  },
  {
    title: "Prepare your application",
    text: "Ask the office which documents to bring and arrange a visit if the school requests one.",
  },
  {
    title: "Confirm the next steps",
    text: "The office will explain the current fees, dates, and steps to complete enrolment.",
  },
] as const;
