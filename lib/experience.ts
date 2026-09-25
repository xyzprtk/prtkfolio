export interface ExperienceItem {
  company: string;
  companyUrl: string;
  role: string;
  period: string;
  logo: string;
  bullets: string[];
}

/**
 * Work history. Single source: the home section and any future resume page read
 * from here, so a role is never described in two places.
 */
export const experience: ExperienceItem[] = [
  {
    company: "Dun and Bradstreet",
    companyUrl: "https://www.dnb.com/",
    role: "Data Science Apprentice (Risk Analysis and Modeling)",
    period: "June 2025 - Present",
    logo: "/dnb.svg",
    bullets: [
      "Collaborated with the data science team on the Delinquency Score Model by leading feature engineering and enabling an XGBoost-driven probability-to-score mapping (101 to 670) with Class 1 to 5 risk segmentation, improving model discriminatory power (AUC +4, KS +7).",
      "Developed scorecard-style models that convert predictive output into business-interpretable risk scores.",
      "Conducted SQL-driven EDA and data quality validation on large datasets (50M+ records) to support modeling workflows.",
      "Performed performance validation of external vendor data against internal risk models.",
    ],
  },
];
