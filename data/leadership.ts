import type { Leader } from "@/types";

// Names and roles from the Company Profile 2026, page 5. Affiliations are left out until each one is confirmed.
export const leaders: Leader[] = [
  {
    id: "ceo",
    slug: "ahmed-al-hassan",
    name: "Ahmed Al-Hassan",
    role: { en: "CEO", ar: "الرئيس التنفيذي" },
  },
  {
    id: "strategy",
    slug: "tariq-al-kwaitim",
    name: "Tariq Al-Kwaitim",
    role: { en: "Strategic Director", ar: "المدير الاستراتيجي" },
  },
  {
    id: "esports",
    slug: "mohamed-ashraf",
    name: "Mohamed Ashraf",
    role: { en: "Esports Director", ar: "مدير الرياضات الإلكترونية" },
  },
];
