export type ProjectCategory =
  | "All"
  | "Client Work"
  | "AI & Agents"
  | "MCP & Tooling";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  statusLabel: string;
  summary: string;
  whatItDoes: string;
  scopeNotes: string;
  technologies: readonly string[];
  verifiedLink?: {
    label: string;
    href: string;
  };
  featuredOnHome?: boolean;
}

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "All",
  "Client Work",
  "AI & Agents",
  "MCP & Tooling",
];

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "deore-tractor",
    title: "Deore Tractor & Agricultural Services",
    category: "Client Work",
    statusLabel: "Real client website project",
    summary:
      "A bilingual Marathi and English business website built for an agricultural machinery and tractor services provider.",
    whatItDoes:
      "Presents available tractor and farm equipment services clearly in both Marathi and English so local customers can review offerings and start an inquiry from mobile or desktop.",
    scopeNotes:
      "Real client website project. Private client details and contact information are kept confidential.",
    technologies: ["Bilingual Web (MR / EN)", "Responsive Layout"],
    verifiedLink: {
      label: "View Project",
      href: "https://deore-agri-services.pages.dev",
    },
    featuredOnHome: true,
  },
  {
    id: "orderlens",
    title: "OrderLens",
    category: "AI & Agents",
    statusLabel: "AI engineering prototype",
    summary:
      "A CNC order pre-check assistant built to validate machining order specifications and inputs before production handoff.",
    whatItDoes:
      "Reviews incoming order descriptions and required parameters, flags missing or inconsistent specification details early and prepares a clearer intake summary.",
    scopeNotes:
      "Engineering prototype focused on text and structured order specification validation (does not process CAD files).",
    technologies: ["Python", "Structured Input Validation", "AI Assistant"],
    verifiedLink: {
      label: "View Repository",
      href: "https://github.com/gbyGaurav/orderlens",
    },
    featuredOnHome: true,
  },
  {
    id: "syntera",
    title: "SYNTERA",
    category: "AI & Agents",
    statusLabel: "Academic / research framework",
    summary:
      "An autonomous multi-agent data quality assessment and repair framework with repair planning and human approval.",
    whatItDoes:
      "Assesses dataset quality issues across coordinated agents, generates structured repair plans and pauses for a human approval workflow before applying fixes.",
    scopeNotes:
      "Academic and research engineering framework built for structured data repair workflows; not a commercial client deployment.",
    technologies: ["LangGraph", "Pydantic", "Multi-Agent Repair Planning", "Human Approval"],
    verifiedLink: {
      label: "View Repository",
      href: "https://github.com/gbyGaurav/Syntera",
    },
    featuredOnHome: true,
  },
  {
    id: "compliance-readiness-mcp",
    title: "Compliance Readiness MCP",
    category: "MCP & Tooling",
    statusLabel: "MCP prototype",
    summary:
      "A Model Context Protocol server prototype offering structured tools for compliance readiness checks.",
    whatItDoes:
      "Exposes schema-defined MCP tools so compatible AI assistants can evaluate readiness criteria through predictable tool calls rather than ad-hoc prompting.",
    scopeNotes:
      "Open-source MCP prototype repository.",
    technologies: ["Model Context Protocol (MCP)", "Python", "Tool Schemas"],
    verifiedLink: {
      label: "View Repository",
      href: "https://github.com/gbyGaurav/compliance-readiness-mcp",
    },
    featuredOnHome: true,
  },
];
