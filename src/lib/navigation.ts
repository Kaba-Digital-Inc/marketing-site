export type NavigationItem = { label: string; href: string; note: string };
export type NavigationGroup = { label: string; items: NavigationItem[] };
export const navigation: NavigationGroup[] = [
  {
    label: "Co-build",
    items: [
      {
        label: "For startup founders",
        href: "/co-build/",
        note: "Build the AI core together",
      },
      {
        label: "Who we select",
        href: "/co-build/#selection",
        note: "The six things we look for",
      },
      {
        label: "The partnership model",
        href: "/co-build/#model",
        note: "Fees, equity, and written terms",
      },
      {
        label: "How we work",
        href: "/co-build/#process",
        note: "From application to partnership",
      },
      {
        label: "Our commitments",
        href: "/co-build/#commitments",
        note: "Consent, confidentiality, and alignment",
      },
      {
        label: "Apply to co-build",
        href: "/co-build/#apply",
        note: "Tell us what you are building",
      },
      {
        label: "Investors & accelerators",
        href: "/investors/",
        note: "Portfolio teams and builder connections",
      },
    ],
  },
  {
    label: "What we build",
    items: [
      {
        label: "AI product engineering",
        href: "/services/",
        note: "Product, interface, inference, and delivery",
      },
      {
        label: "AI agent development",
        href: "/services/ai-agent-development/",
        note: "Tools, memory, and accountable actions",
      },
      {
        label: "AI automation",
        href: "/services/ai-automation/",
        note: "Workflows that handle messy inputs",
      },
      {
        label: "Voice & realtime agents",
        href: "/services/voice-agents/",
        note: "Conversations with a human handoff",
      },
      {
        label: "Retrieval & knowledge",
        href: "/services/knowledge-rag/",
        note: "Answers grounded in your own data",
      },
      {
        label: "Agents on Cloudflare",
        href: "/cloudflare/",
        note: "State, execution, models, and tools",
      },
    ],
  },
  {
    label: "Ventures",
    items: [
      {
        label: "Our ventures",
        href: "/ventures/",
        note: "Products founded and run in the studio",
      },
      {
        label: "ClawBuilders.club",
        href: "/ventures/clawbuilders/",
        note: "Where AI builders ship together",
      },
    ],
  },
  {
    label: "Resources",
    items: [
      {
        label: "Insights & guides",
        href: "/blog/",
        note: "Architecture, product choices, and practical AI",
      },
      {
        label: "Hands-on AI labs",
        href: "/labs/",
        note: "Build a working example in checkpoints",
      },
      {
        label: "Team workshops",
        href: "/workshops/",
        note: "Bring a lab to your team or portfolio",
      },
      {
        label: "Starter templates",
        href: "/starters/",
        note: "Code, release status, and repositories",
      },
      {
        label: "Newsletter",
        href: "/newsletter/",
        note: "New writing, labs, and releases",
      },
    ],
  },
  {
    label: "Studio",
    items: [
      {
        label: "About Kaba Digital Inc.",
        href: "/about/",
        note: "A small, independent AI venture studio",
      },
      {
        label: "Our technology",
        href: "/technology/",
        note: "How we choose models and platforms",
      },
      {
        label: "Toronto & worldwide",
        href: "/locations/toronto/",
        note: "Where we build and bring people together",
      },
      {
        label: "Partners & sponsors",
        href: "/partners/",
        note: "Platforms and support for ClawBuilders",
      },
      {
        label: "Contact",
        href: "/contact/",
        note: "Start with a message or a call",
      },
    ],
  },
];
