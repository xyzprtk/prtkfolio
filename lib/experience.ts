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
  /** `**like this**` is drawn in bright text, so a skim still lands on it. */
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
      "**Picking what people see.** Two-tower models and embeddings find the candidates, then a ranker puts them in order.",
      "**Proving it works.** Offline metrics throw out the weak ideas. A/B tests on live traffic decide the rest.",
      "**Keeping it alive.** Serving, CI/CD, drift checks, and a checkpoint to roll back to when a model misbehaves.",
    ],
  },
  {
    company: "Dun and Bradstreet",
    companyUrl: "https://www.dnb.com/",
    role: "Data Science Apprentice, risk modeling",
    period: "June 2025 to June 2026",
    location: "Chennai, hybrid",
    logo: "/dnb.svg",
    bullets: [
      "Led feature engineering on an XGBoost delinquency score. **AUC went up 4 points and KS went up 7.**",
      "Turned raw probabilities into a 101 to 670 score with five risk classes, so a credit team had **a number they could act on**.",
      "Wrote a lot of SQL against **tables of 50M+ records**, mostly to check the data before trusting it. Vendor data got the same treatment.",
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
