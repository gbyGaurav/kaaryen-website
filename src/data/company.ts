export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface QualityItem {
  title: string;
  description: string;
}

export const COMPANY_INFO = {
  name: "Kaaryen",
  tagline: "Build Better. Work Smarter. Move Forward.",
  heroHeadline: "Good technology should make work simpler.",
  heroDescription:
    "We help businesses build better digital experiences, automate everyday work and put AI to practical use.",
  positioning:
    "Kaaryen is an independent digital and technology startup building business websites, web applications, AI-powered solutions and workflow automation systems.",
  introLead: "Technology is useful when it makes something easier, faster or better.",
  introBody:
    "Kaaryen is an AI automation and digital solutions startup in Nashik, Maharashtra, India, founded by Gaurav Bharat Deore. We work with businesses to build practical solutions around their actual needs — from websites and custom software to AI applications and automation.",
  location: "Nashik, Maharashtra, India",
  founder: {
    name: "Gaurav Bharat Deore",
    role: "Founder, Kaaryen",
    education: "B.E. Final Year Artificial Intelligence & Data Science (2027)",
    email: "bharatdeore7813@gmail.com",
    phone: "+91-9373446328",
    phoneHref: "tel:+919373446328",
    whatsappHref: "https://wa.me/919373446328",
    linkedin: "https://www.linkedin.com/in/gaurav-deore-76b49b335",
    github: "https://github.com/gbyGaurav",
  },
} as const;

export const ABOUT_COPY = {
  introParagraphOne:
    "Kaaryen started with a simple belief: technology is most useful when it solves a real problem.",
  introParagraphTwo:
    "We work on websites, software applications, AI-powered tools and automation systems. Our approach is straightforward: understand what needs to improve, find the right way to build it, and keep the solution practical.",
  whyItExists:
    "Many small and growing businesses still rely on scattered spreadsheets, manual follow-ups and outdated websites simply because custom software feels out of reach. Kaaryen exists to close that gap with focused tools shaped around how a team actually works.",
  techApproach:
    "We do not start with a trend and look for a problem to attach it to. Sometimes the right answer is a clean website with an inquiry form. Other times it is a document search assistant, a connected API or a workflow that saves a team from copying data by hand.",
  philosophyPoints: [
    {
      title: "Clarity before code",
      description:
        "We map out the workflow and edge cases with you before deciding on tools, frameworks or automation.",
    },
    {
      title: "Grounded outputs",
      description:
        "When AI is part of a system, answers stay tied to your approved documents and structured input rules.",
    },
    {
      title: "People stay in control",
      description:
        "Important approvals, customer replies and data changes keep human review built into the workflow.",
    },
    {
      title: "Maintainable builds",
      description:
        "Clean interfaces and modular backend code make it easier to update and extend what we build over time.",
    },
  ],
} as const;

export const HOW_WE_WORK: readonly ProcessStep[] = [
  {
    step: "01",
    title: "Understand the problem",
    description:
      "We learn how your team currently handles customers, records and daily tasks so we know what actually slows work down.",
  },
  {
    step: "02",
    title: "Plan the solution",
    description:
      "We agree on a practical scope—whether that is a website, a custom application, an automation script or an AI tool.",
  },
  {
    step: "03",
    title: "Build and test",
    description:
      "We write clean code, check edge cases and test the system across desktop and mobile before anything goes live.",
  },
  {
    step: "04",
    title: "Deliver and improve",
    description:
      "We launch the work smoothly and stay available to refine details as your requirements evolve.",
  },
];

export const WHY_KAARYEN: readonly QualityItem[] = [
  {
    title: "Practical solutions",
    description:
      "We focus on software and automation that solve concrete everyday bottlenecks rather than adding complexity.",
  },
  {
    title: "Clear communication",
    description:
      "Plain-language explanations, honest trade-offs and realistic timelines without technical jargon.",
  },
  {
    title: "Thoughtful engineering",
    description:
      "Clean structure, input validation and reliable APIs built so your tools stay dependable after launch.",
  },
  {
    title: "Solutions based on business requirements",
    description:
      "Work is shaped around your workflow, customers and budget instead of forcing a rigid template.",
  },
];
