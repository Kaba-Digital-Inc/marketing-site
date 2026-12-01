import type { FigureName } from "@/components/Figure";
export type EngineeringTopic = {
  id: string;
  title: string;
  heading: string;
  description: string;
  figure: FigureName;
  intro: string;
  definition: string;
  patterns: [string, string][];
  decisions: [string, string][];
  deliverables: string[];
  faqs: { q: string; a: string }[];
};
export const engineering: EngineeringTopic[] = [
  {
    id: "ai-agent-development",
    title: "AI agent development for startup products",
    heading: "AI agents, built to act.",
    description:
      "AI agent development for startup products: tools, memory, evaluation, approvals, and reliable operation. Built inside Kaba Digital Inc.’s venture partnerships.",
    figure: "exploded",
    intro:
      "Agents that read a request, use your product’s tools and data, and carry a task through to a result. We build the AI core alongside the founders, from a working prototype to operation.",
    definition:
      "An agent does more than answer in a chat. It chooses among actions, uses tools, and works within explicit limits. Building one well means designing its context, permissions, evaluation, and failure handling together with the user experience.",
    patterns: [
      [
        "Workflow agents",
        "Triage, route, draft, and act inside connected tools, with approval steps for sensitive actions.",
      ],
      [
        "Knowledge agents",
        "Retrieve from your documents and data, cite the evidence, and make uncertainty visible.",
      ],
      [
        "Voice and realtime agents",
        "Handle a live conversation with interruption support and a clear handoff to a person.",
      ],
      [
        "MCP servers and tool integrations",
        "Expose product capabilities to AI clients through secured, observable tools.",
      ],
      [
        "Multi-agent systems",
        "Coordinate specialists with clear responsibilities and handoffs when one agent cannot cover the job.",
      ],
      [
        "Evaluation and monitoring",
        "Test sets, release checks, tracing, and cost tracking for new agents or systems already running.",
      ],
    ],
    decisions: [
      [
        "Scope the task",
        "Map the user’s request, available data, connected systems, and actions the agent is allowed to take. Agree how success will be measured.",
      ],
      [
        "Prove the risky part",
        "Test a working version against real examples before committing to the larger product. Compare a model-led approach with simpler alternatives.",
      ],
      [
        "Build and operate",
        "Ship in increments with evaluation, approvals, logs, and cost checks. Document the system so the venture can maintain and extend it.",
      ],
    ],
    deliverables: [
      "A written scope and measure of success",
      "Working tools, memory, and product integration",
      "Evaluation cases and release checks",
      "A visible cost per task",
      "Permissions, approvals, and failure handling",
      "Documentation and operating notes",
    ],
    faqs: [
      {
        q: "How is an agent different from a chatbot?",
        a: "A chatbot mainly responds in a conversation. An agent can use tools, choose an action, and carry a task through several steps. That extra ability needs limits, evaluation, and ways to recover from errors.",
      },
      {
        q: "Can you improve an agent we have already built?",
        a: "Yes. Within a co-building partnership, we can start with its evaluation, cost per task, failure handling, and permissions, then tackle the largest gaps before changing the model.",
      },
      {
        q: "Which models and platforms do you use?",
        a: "We choose per product. Our technology page covers the model, agent, data, and platform options, including Cloudflare, Vercel AI SDK, Mastra, and LiveKit.",
      },
      {
        q: "How are scope, timing, and cost agreed?",
        a: "We start by understanding the product and testing its riskiest part. The partnership sets the scope, fee, and equity in writing. Timing depends on integrations, quality requirements, and the first release we agree to build.",
      },
    ],
  },
  {
    id: "ai-automation",
    title: "AI automation and agent workflows for startups",
    heading: "Keep the work moving.",
    description:
      "Build AI automation into a startup product: document intake, request triage, support workflows, and reporting, with evaluation and human approval where needed.",
    figure: "keyboard",
    intro:
      "Turn repeated, messy work into a product capability. We combine models, ordinary code, existing tools, and human review around a workflow the venture can measure and run.",
    definition:
      "AI automation handles unstructured input inside a workflow: an email, an invoice, a support request, or a conversation. The model helps interpret the input; explicit code handles the steps that need to stay predictable.",
    patterns: [
      [
        "Email and request triage",
        "Sort, label, route, and prepare a response, with a person checking unusual or sensitive cases.",
      ],
      [
        "Document intake",
        "Extract structured data from forms, invoices, and contracts, then flag missing or conflicting information.",
      ],
      [
        "Quotes and proposals",
        "Prepare a draft from an intake and a template, ready for the responsible person to review.",
      ],
      [
        "Lead qualification and follow-up",
        "Organise incoming interest, prepare follow-ups, and connect the result to the product’s existing systems.",
      ],
      [
        "Reports and meeting notes",
        "Turn scattered updates into summaries, tasks, and repeatable reports.",
      ],
      [
        "Support first response",
        "Draft an answer using the product’s knowledge base, with a clear escalation when the evidence is weak.",
      ],
    ],
    decisions: [
      [
        "Choose the first workflow",
        "Look for work that happens often, has a measurable result, and is recoverable when something goes wrong.",
      ],
      [
        "Buy, connect, or build",
        "Try the tools already available. Add a small integration where that is enough; build custom logic when the workflow is part of the product’s advantage.",
      ],
      [
        "Measure the whole loop",
        "Track time, errors, review effort, and the cost to run each task. Improve the workflow from those observations.",
      ],
    ],
    deliverables: [
      "A mapped workflow and success measure",
      "Build-versus-buy decisions",
      "Connected systems and approval steps",
      "A working automation tested on real cases",
      "Cost and quality checks",
      "Documentation for the team operating it",
    ],
    faqs: [
      {
        q: "What should we automate first?",
        a: "Start with something frequent, measurable, and recoverable. Document intake, request triage, reporting, and support drafts are common candidates. The right choice depends on the actual work and the cost of an error.",
      },
      {
        q: "Does every step need AI?",
        a: "No. Rules and ordinary software are often better for predictable steps. We use a model where interpretation is useful and keep the rest explicit.",
      },
      {
        q: "Do you build custom software or configure existing tools?",
        a: "Both. We prefer existing tools when they fit, and add custom engineering where the venture needs a capability it cannot get elsewhere.",
      },
      {
        q: "How do you handle customer data?",
        a: "Before connecting a system, we review what data it needs, where it goes, and what the vendor retains. Access, human approvals, and product-specific privacy requirements shape the implementation.",
      },
    ],
  },
  {
    id: "voice-agents",
    title: "Voice AI and realtime agents for startups",
    heading: "Voice, with a purpose.",
    description:
      "Co-build conversational AI products with realtime speech, interruption handling, telephony or browser voice, evaluation, and a clear handoff to a person.",
    figure: "phone",
    intro:
      "A conversation is part of the product, not a demo bolted onto it. We build voice experiences around the task, the time it takes to respond, and what happens when a person needs to take over.",
    definition:
      "A voice agent combines listening, reasoning, and speech with the tools needed to finish a task. The quality of the experience depends on the whole loop: latency, interruptions, context, and recovery.",
    patterns: [
      [
        "Browser voice experiences",
        "A spoken interface inside a web product, connected to the same tools and information as the rest of the app.",
      ],
      [
        "Telephony and intake",
        "Collect information, understand a request, and prepare the next step in a structured workflow.",
      ],
      [
        "Realtime interaction",
        "Handle interruptions, preserve conversational context, and keep responses brief enough to be useful.",
      ],
      [
        "Human handoff",
        "Transfer the conversation and relevant context when the agent reaches a limit or the user asks for a person.",
      ],
    ],
    decisions: [
      [
        "Start from the conversation",
        "Map a small number of useful tasks and the places the experience should stop, ask, or hand over.",
      ],
      [
        "Test the full loop",
        "Evaluate latency, transcription errors, interruptions, model behaviour, and tool results together.",
      ],
      [
        "Operate with evidence",
        "Review consented examples and task outcomes, track cost, and improve the parts that create friction.",
      ],
    ],
    deliverables: [
      "A defined conversation and handoff flow",
      "Speech and language model integration",
      "Tools connected to the product",
      "Latency and quality evaluation",
      "Usage and cost tracking",
      "Operating notes for the venture team",
    ],
    faqs: [
      {
        q: "What do you build voice agents with?",
        a: "LiveKit Agents is one of the tools in our stack. Speech, language, and hosting choices depend on latency, quality, data requirements, and the product’s existing architecture.",
      },
      {
        q: "Can the agent hand over to a person?",
        a: "Yes. We design a handoff path and decide which context should travel with it, so the user does not have to start over.",
      },
      {
        q: "Can our team learn the approach first?",
        a: "Our Voice agents with LiveKit lab covers a working browser voice agent, interruptions, and a handoff. The lab page lists prerequisites and scheduling status.",
      },
    ],
  },
  {
    id: "knowledge-rag",
    title: "Retrieval and RAG systems for AI products",
    heading: "Answers with evidence.",
    description:
      "Retrieval and knowledge systems for AI products: document ingestion, search, citations, access control, and evaluation, built with startup founders.",
    figure: "cabinet",
    intro:
      "Give the product access to the information its users need, with evidence they can inspect. We build retrieval around the data, the permissions, and the questions people actually ask.",
    definition:
      "Retrieval-augmented generation finds relevant information before asking a model to answer. It is a system of ingestion, search, context, and evaluation; a vector database alone does not make the answer reliable.",
    patterns: [
      [
        "Document ingestion",
        "Prepare and update content from the documents and systems the product depends on.",
      ],
      [
        "Search and retrieval",
        "Combine chunking, embeddings, vector search, or keyword search around the material and the query.",
      ],
      [
        "Grounded answers",
        "Bring retrieved evidence into the response and show useful citations that a person can follow.",
      ],
      [
        "Permissions and boundaries",
        "Respect access to source material and make missing evidence or uncertainty clear.",
      ],
    ],
    decisions: [
      [
        "Understand the source material",
        "Review structure, freshness, ownership, and access rules before selecting a retrieval approach.",
      ],
      [
        "Build a useful test set",
        "Collect representative questions and expected evidence. Measure retrieval quality separately from answer quality.",
      ],
      [
        "Keep the knowledge current",
        "Plan updates, failures, monitoring, and cost, so the product can stay useful as the underlying information changes.",
      ],
    ],
    deliverables: [
      "A documented ingestion and update path",
      "Search and retrieval integrated with the product",
      "Source citations and access rules",
      "Representative evaluation questions",
      "Monitoring and cost tracking",
      "Documentation for maintaining the knowledge system",
    ],
    faqs: [
      {
        q: "Can retrieval eliminate hallucinations?",
        a: "No. Retrieval gives a model relevant evidence, but both search and generation can fail. We test the two parts, show sources, and decide when the product should decline to answer.",
      },
      {
        q: "Which storage and search tools do you use?",
        a: "Options in our stack include Postgres, vector search, object storage, and Cloudflare’s data services. We choose around the information, access rules, update frequency, and the team operating the product.",
      },
      {
        q: "Can we use our existing documents and systems?",
        a: "That is usually the starting point. The first step is understanding their structure, permissions, and quality, then deciding what needs to be connected or prepared.",
      },
    ],
  },
];
