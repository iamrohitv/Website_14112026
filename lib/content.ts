export const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Solutions", href: "#solutions" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Use Cases", href: "#use-cases" },
];

export type HeroLogo = {
  name: string;
  mark: "clover" | "hubspot" | "salon" | "attio" | "palate" | "canary" | "hyperspell";
  className?: string;
};

export const heroLogos: HeroLogo[] = [
  { name: "clover", mark: "clover" },
  { name: "HubSpot", mark: "hubspot", className: "logoBold" },
  { name: "SalonScale", mark: "salon" },
  { name: "Attio", mark: "attio", className: "logoWide" },
  { name: "palate", mark: "palate", className: "logoSerif" },
  { name: "Canary", mark: "canary" },
  { name: "Hyperspell", mark: "hyperspell" },
];

export const statementLines = [
  "Buyers want to understand your product before they talk to sales.",
  "Sales wants every conversation to start further ahead.",
  "Traditional demos slow both down.",
  "Hobbes changes that.",
];

export type HowItWorksStep = {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  summary: string;
  rows: string[];
};

export const howItWorksSteps: HowItWorksStep[] = [
  {
    id: "understand",
    title: "Understand The Buyer First",
    shortTitle: "Understand",
    description:
      "Hobbes opens every demo by understanding who is on the other side. It asks about their role, goals, and what brought them here. This context shapes everything that follows.",
    summary:
      "The buyer is a VP of Revenue Operations at a 400-person logistics company. They want fewer handoffs and a faster quote-to-cash process. Hobbes starts with discovery, then shows the approval workflow that matters most.",
    rows: ["Timeline", "Stakeholders"],
  },
  {
    id: "show",
    title: "Show What Matters",
    shortTitle: "Show",
    description:
      "Based on what it learns, Hobbes selects what to demo. As questions come up, the demo adapts in real time, shifting to the workflows and features that matter most.",
    summary:
      "Hobbes builds a walkthrough around the buyer’s role and priorities. Instead of a fixed tour, it opens the exact workflows, integrations, and product areas the buyer came to see.",
    rows: ["Relevant workflows", "Integrations"],
  },
  {
    id: "move",
    title: "Move The Conversation Forward",
    shortTitle: "Move",
    description:
      "When the demo reaches a natural stopping point, Hobbes can schedule a follow-up call, send a recap email, or continue the walkthrough if more detail is needed.",
    summary:
      "The buyer is ready for a deeper conversation. Hobbes proposes time with the right rep, sends a recap of what was covered, and captures the open questions for the team.",
    rows: ["Next step", "Rep routing"],
  },
  {
    id: "shared",
    title: "Create Shared Understanding",
    shortTitle: "Shared",
    description:
      "Hobbes walks the buyer through a personalized, interactive demo built around their goals and context.",
    summary:
      "Hobbes gives Maya Chen, VP of Operations at Northwind, a guided walkthrough of the workflows her team needs. She leaves with a shared understanding of the product, the value, and the next step.",
    rows: ["Timeline", "Stakeholders"],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Hobbes is the first product I’ve seen that gives customers the demo experience they want, on demand. This is what modern GTM looks like.",
    name: "Conor Brennan-Burke",
    role: "Founder & CEO, Hyperspell",
    avatar: "/avatars/conor.jpg",
  },
  {
    quote:
      "Hobbes dramatically speeds up our process by getting to a demo immediately. It’s far more engaging and relevant than scrolling through a website.",
    name: "Han Gu",
    role: "Co-Founder & CTO, Palate Insights",
    avatar: "/avatars/han.jpg",
  },
  {
    quote:
      "Hobbes materially accelerates and strengthens our sales process. It lets us deliver deeply personal demos to prospects who may not be ready to book a live demo.",
    name: "Joseph Helmy",
    role: "Founder & CEO, Haulvana",
    avatar: "/avatars/joseph.jpg",
  },
  {
    quote:
      "It was able to replay a lot of the things that I would be saying on sales calls, except I didn’t have to actually be there.",
    name: "Aiswarya Sankar",
    role: "Founder & CEO, Entelligence AI",
    avatar: "/avatars/aiswarya.jpg",
  },
];

export type Outcome = {
  title: string;
  description: string;
  visual: "demo" | "conversation" | "metrics";
};

export const outcomes: Outcome[] = [
  {
    title: "Revenue That Scales",
    description: "Run demos for every buyer who shows interest. No added headcount.",
    visual: "demo",
  },
  {
    title: "More Informed Buyers",
    description:
      "Buyers arrive with context and shared understanding. Less explaining on the call.",
    visual: "conversation",
  },
  {
    title: "Faster Sales Cycles",
    description: "Sales conversations start further along. Fewer reset calls.",
    visual: "metrics",
  },
];

export type GettingStartedTab = {
  id: string;
  label: string;
  description: string;
  panelTitle: string;
  panelCount: string;
};

export const gettingStartedTabs: GettingStartedTab[] = [
  {
    id: "train",
    label: "1. Train",
    description: "Provide product docs, demo recordings, product access and messaging.",
    panelTitle: "Knowledge Sources",
    panelCount: "Indexing 18 sources",
  },
  {
    id: "simulate",
    label: "2. Simulate",
    description: "Test the demo against simulated buyer scenarios before launch.",
    panelTitle: "Simulations",
    panelCount: "Simulating 324/1000 runs",
  },
  {
    id: "launch",
    label: "3. Launch",
    description:
      "Start with a subset of traffic or internal users. Expand rollout once you are ready.",
    panelTitle: "Deployments",
    panelCount: "Live on 3 surfaces",
  },
  {
    id: "improve",
    label: "4. Improve",
    description:
      "Hobbes improves automatically as it runs demos, with tuning optional from your team.",
    panelTitle: "Performance",
    panelCount: "Last 30 days",
  },
];

export const simulationRows = [
  {
    name: "Albert Flores",
    role: "Product Manager",
    status: "Discovery Meeting",
    state: "done" as const,
    avatar: "/avatars/albert.jpg",
  },
  {
    name: "Darrell Steward",
    role: "Account Executive",
    status: "Renewal Meeting",
    state: "done" as const,
    avatar: "/avatars/darrell.jpg",
  },
  {
    name: "Kathryn Murphy",
    role: "Sales Manager",
    status: "Follow-up",
    state: "warning" as const,
    avatar: "/avatars/kathryn.jpg",
  },
  {
    name: "Jack Cooper",
    role: "Sales Director",
    status: "Analyzing",
    state: "progress" as const,
    avatar: "/avatars/jack.jpg",
  },
  {
    name: "Jerome Bell",
    role: "Revenue Lead",
    status: "Onboarding",
    state: "progress" as const,
    avatar: "/avatars/jerome.jpg",
  },
];

export type UseCase = {
  title: string;
  heading: string;
  description: string;
  icon: "marketing" | "sales" | "success";
};

export const useCases: UseCase[] = [
  {
    title: "Marketing",
    heading: "Perfect On Your Site Or In Outbound",
    description:
      "Drive your funnel with Hobbes on your site or in outbound campaigns. Answer questions, personalize experiences, and book meetings.",
    icon: "marketing",
  },
  {
    title: "Sales",
    heading: "Starts Before Proposals",
    description:
      "Buyers get demos on their schedule. Hobbes addresses objections, explores workflows, and captures intent for reps to close.",
    icon: "sales",
  },
  {
    title: "Customer Success",
    heading: "Guide Customer Onboarding",
    description:
      "Empower customers with an agentic product walkthrough. Shorten onboarding, resolve common issues, and boost user engagement.",
    icon: "success",
  },
];

export type ComparisonRow = {
  feature: string;
  hobbes: "check" | "warning" | "dot";
  chatbot: "check" | "warning" | "dot";
  tours: "check" | "warning" | "dot";
};

export const comparisonRows: ComparisonRow[] = [
  {
    feature: "Explains your product like your best rep would",
    hobbes: "check",
    chatbot: "check",
    tours: "dot",
  },
  {
    feature: "Adapts to each conversation in real time",
    hobbes: "check",
    chatbot: "check",
    tours: "dot",
  },
  {
    feature: "Guides buyers through real product workflows",
    hobbes: "check",
    chatbot: "warning",
    tours: "dot",
  },
  {
    feature: "Answers technical questions with depth",
    hobbes: "check",
    chatbot: "warning",
    tours: "dot",
  },
  {
    feature: "Improves with every conversation",
    hobbes: "check",
    chatbot: "warning",
    tours: "dot",
  },
  {
    feature: "Creates a real buying conversation",
    hobbes: "check",
    chatbot: "warning",
    tours: "dot",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "How does Hobbes learn my product and improve over time?",
    answer:
      "Hobbes is trained on the same knowledge your best reps use. You share product docs, help center articles, sales call recordings, and other materials. Hobbes ingests it all and builds a deep understanding of your product, your buyers, and your positioning. Every conversation adds to that understanding, so answers get sharper over time.",
  },
  {
    question: "What does training a Hobbes agent look like?",
    answer:
      "Training starts with your product knowledge. We connect your docs, help center, demo recordings, and positioning, then tune guidelines for the roles, industries, and use cases you care about. Most teams are ready to run simulations within days.",
  },
  {
    question: "What's the risk of competitors going through a demo?",
    answer:
      "Your demo is only as exposed as you choose. Hobbes can require verification, limit sensitive areas, and log every conversation. Competitors may always visit your website, but they leave with no more than any other buyer would.",
  },
  {
    question: "Where can we deploy Hobbes?",
    answer:
      "Hobbes can live on your website, in outbound links, or embedded inside your product. The same agent can be deployed across marketing, sales, and customer success, with one shared understanding of your product.",
  },
  {
    question: "How long does it take to go live?",
    answer:
      "Most teams launch in weeks, not months. Once your knowledge is connected and simulations look right, start with a subset of traffic and expand when you are ready. Hobbes keeps improving automatically after launch.",
  },
];

export const footerColumns = [
  {
    title: "Platform",
    links: [
      { label: "Features", href: "#how-it-works" },
      { label: "Outcomes", href: "#outcomes" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Use Cases", href: "#use-cases" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Terms", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Trust Center", href: "#" },
    ],
  },
];
