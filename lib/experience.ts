export interface ExperienceItem {
  company: string;
  companyUrl: string;
  role: string;
  /**
   * The employer, when it isn't the client. Set for a placement, so the page
   * says who pays you as well as where you work.
   */
  via?: { name: string; logo: string; url: string };
  period: string;
  location?: string;
  logo: string;
  bullets: string[];
}

/**
 * Work history. Single source: the home section and any future resume page read
 * from here, so a role is never described in two places.
 */
export const experience: ExperienceItem[] = [
  {
    company: "H&M Group",
    companyUrl: "https://hmgroup.com/",
    role: "Machine Learning Consultant",
    via: {
      name: "CodePrism",
      logo: "/codeprism.png",
      url: "https://codeprism.in/",
    },
    period: "July 2026 to Present",
    location: "Bangalore, hybrid",
    logo: "/hm.svg",
    bullets: [
      "Build the models behind recommendations: candidate generation and retrieval, embeddings, two-tower architectures, and the ranking that decides what someone sees first.",
      "Design the evaluation, from offline metrics that filter out weak ideas through to A/B tests on live traffic before anything reaches production.",
      "Look after the MLOps side of the system. That means serving, CI/CD, data drift monitoring, and checkpointing so a misbehaving model can be rolled back.",
    ],
  },
  {
    company: "Dun and Bradstreet",
    companyUrl: "https://www.dnb.com/",
    role: "Data Science Apprentice, Risk Analysis and Modeling",
    period: "June 2025 to June 2026",
    location: "Chennai, hybrid",
    logo: "/dnb.svg",
    bullets: [
      "Led feature engineering for a delinquency score model. The XGBoost output went into a 101 to 670 score band split across five risk classes, lifting AUC by 4 points and KS by 7.",
      "Built scorecard-style models that turn a probability into a number a credit team can act on.",
      "Ran the SQL-heavy exploration and data quality checks, usually across datasets with 50M+ records.",
      "Checked external vendor data against internal risk models.",
    ],
  },
];

export interface EducationItem {
  institution: string;
  institutionUrl: string;
  qualification: string;
  period: string;
  /** Where the institution sits, shown opposite its name. */
  location: string;
  /**
   * The crest. White rather than the VIT blue: the blue sits at 1.63:1 against
   * the tile and is effectively invisible. Lifting it until it reads washes the
   * hue out anyway, so the mark ships in white.
   */
  logo: string;
}

/**
 * Education. Kept beside work history because that is where a reader looks for
 * it, and rendered with the same row shape.
 */
export const education: EducationItem[] = [
  {
    institution: "Vellore Institute of Technology",
    institutionUrl: "https://vit.ac.in/",
    qualification: "B.Tech, Computer Science with Data Science",
    period: "2021 to 2025",
    location: "Vellore, India",
    logo: "/vit.png",
  },
];
