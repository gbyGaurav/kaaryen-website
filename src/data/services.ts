export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  homeDescription: string;
  useCaseExample: string;
  whatItIs: string;
  problemItSolves: string;
  howBusinessesUseIt: string;
  whatKaaryenDelivers: string;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "ai-chatbots-agents",
    number: "01",
    title: "AI-powered chatbots and AI agents",
    homeDescription:
      "Give customers a convenient way to find answers to common questions using information relevant to your business.",
    useCaseExample:
      "An assistant on your website that answers service questions, checks availability and captures customer inquiries.",
    whatItIs:
      "Conversational assistants and task-focused agents connected to your business rules, structured forms and approved fallback paths.",
    problemItSolves:
      "Staff often spend hours replying to the same timing, pricing and process questions by phone or chat, while visitors leave if they do not get a quick response.",
    howBusinessesUseIt:
      "Clinics, local service providers and growing companies add a chat helper that handles routine inquiries, collects contact details and hands complex requests to a team member.",
    whatKaaryenDelivers:
      "A custom website chat widget or assistant UI, tool-calling backend logic with input checks, and a simple review log for conversations and captured leads.",
  },
  {
    id: "rag-applications",
    number: "02",
    title: "RAG applications",
    homeDescription:
      "Search and question-answering tools built directly on top of your own documents, catalogs and policies.",
    useCaseExample:
      "An internal or customer-facing helper that pulls verified answers from product PDFs and SOPs with source citations.",
    whatItIs:
      "Retrieval-Augmented Generation (RAG) systems that index your PDFs, guides and text documents so answers come from your approved material instead of guesswork.",
    problemItSolves:
      "Important answers are often buried inside long manuals, price sheets or policy files that take time to search manually.",
    howBusinessesUseIt:
      "Teams use document search assistants to look up internal procedures quickly, or offer customers accurate answers backed by references to source documents.",
    whatKaaryenDelivers:
      "A document indexing pipeline, vector search retrieval with source citations, and an interface to upload or refresh knowledge-base files.",
  },
  {
    id: "workflow-automation",
    number: "03",
    title: "Business workflow and process automation",
    homeDescription:
      "Many businesses spend time repeating the same tasks every day. We build workflows that reduce manual effort.",
    useCaseExample:
      "Automatically routing website inquiries into a database, sending founder alerts and preparing follow-up queues.",
    whatItIs:
      "Connected background scripts, validation pipelines and notification workflows that handle routine steps consistently.",
    problemItSolves:
      "Manual copy-pasting between forms, messages and spreadsheets leads to missed follow-ups, inconsistent records and lost time.",
    howBusinessesUseIt:
      "Businesses automate inquiry alerts, confirmation queues, order pre-checks and scheduled report exports while keeping human approval where needed.",
    whatKaaryenDelivers:
      "Reliable automation scripts or backend workers, structured database logging, email or webhook notifications and clean CSV export options.",
  },
  {
    id: "business-websites",
    number: "04",
    title: "Business websites and web applications",
    homeDescription:
      "Your website is often the first place people learn about your business. We build clear, responsive sites that make it easier to contact you.",
    useCaseExample:
      "A fast bilingual company website or a custom web portal for managing bookings and client inquiries.",
    whatItIs:
      "Modern, mobile-friendly websites and web applications designed around clear communication, fast loading and straightforward navigation.",
    problemItSolves:
      "Slow or cluttered websites make it difficult for visitors on phones to understand what a business offers or reach out cleanly.",
    howBusinessesUseIt:
      "Companies use tailored websites to explain services in English or regional languages, showcase real work and capture structured inquiries.",
    whatKaaryenDelivers:
      "A responsive React or static web application, accessible inquiry forms, clean typography and deployment setup for fast hosting.",
  },
  {
    id: "custom-ai-applications",
    number: "05",
    title: "Custom AI-powered applications",
    homeDescription:
      "Focused software tools that combine structured validation, multi-step workflows and human review.",
    useCaseExample:
      "Pre-checking incoming order specifications for missing details or reviewing data quality anomalies before updates.",
    whatItIs:
      "Purpose-built software applications where language models work alongside strict schemas and deterministic checks to support specialized tasks.",
    problemItSolves:
      "General chat tools cannot enforce domain rules, validate structured inputs or require human sign-off before changes are made.",
    howBusinessesUseIt:
      "Operations and technical teams use custom tools to pre-screen incoming requests, flag missing specifications and plan data repairs with human approval.",
    whatKaaryenDelivers:
      "A Python and FastAPI backend with schema validation, a clean web interface for reviewing outputs and repeatable test coverage.",
  },
  {
    id: "api-mcp-integrations",
    number: "06",
    title: "API and MCP integrations",
    homeDescription:
      "Connect your software, databases and AI tools cleanly using typed APIs and Model Context Protocol servers.",
    useCaseExample:
      "Exposing structured internal checks or database lookups safely to an AI client through standardized MCP tools.",
    whatItIs:
      "Backend REST APIs and Model Context Protocol (MCP) integrations that bridge separate tools and let AI systems read or act only through approved interfaces.",
    problemItSolves:
      "Disconnected software tools force manual work, while ad-hoc scripts connecting AI prompts to internal data become fragile quickly.",
    howBusinessesUseIt:
      "Teams use MCP servers and typed APIs to give AI assistants controlled access to readiness checks, inquiry forms or operational records.",
    whatKaaryenDelivers:
      "Documented REST endpoints or MCP tool servers with schema validation, rate limiting, CORS configuration and clear environment templates.",
  },
  {
    id: "process-digitization",
    number: "07",
    title: "Business process digitization",
    homeDescription:
      "Move paper-heavy or ad-hoc tracking into simple, searchable digital systems your team can actually use.",
    useCaseExample:
      "Replacing notebook or WhatsApp-only inquiry tracking with a clean web intake form and status dashboard.",
    whatItIs:
      "Practical software setups that turn informal, manual operational steps into structured digital records and straightforward internal tools.",
    problemItSolves:
      "When customer details, job requests and statuses live in notebooks or personal chats, it becomes hard to track what is pending or completed.",
    howBusinessesUseIt:
      "Growing local and regional businesses start by digitizing service catalogs, appointment slots or inquiry logs before layering automation on top.",
    whatKaaryenDelivers:
      "A clean database schema, simple intake and management views, status tracking and an incremental path for future automation.",
  },
];
