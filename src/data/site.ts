import {
  Globe,
  Users,
  Boxes,
  IdCard,
  MonitorSmartphone,
  Bot,
  Workflow,
  Send,
  Plug,
  CloudCog,
  ShieldCheck,
  Gauge,
  Sparkles,
  Clock,
  LineChart,
  Layers,
  Stethoscope,
  BrainCircuit,
} from "lucide-react";
import type { Locale } from "@/lib/site-context";

export const trustedByByLocale: Record<Locale, string[]> = {
  en: [
    "Private Clinics",
    "Retail & E-commerce",
    "Manufacturing",
    "Logistics & Fleet",
    "B2B Services",
    "Dental Centers",
    "Education Hubs",
    "Hospitality",
  ],
  ru: [
    "Частные клиники",
    "Ритейл и E-commerce",
    "Производство",
    "Логистика и доставка",
    "B2B-услуги",
    "Стоматологии",
    "Учебные центры",
    "HoReCa",
  ],
  uz: [
    "Xususiy klinikalar",
    "Riteyl va E-commerce",
    "Ishlab chiqarish",
    "Logistika",
    "B2B xizmatlar",
    "Stomatologiyalar",
    "O‘quv markazlar",
    "HoReCa",
  ],
};

export const serviceIcons = [
  Bot,
  Users,
  Send,
  Globe,
  Boxes,
  IdCard,
  MonitorSmartphone,
  Workflow,
  Plug,
  CloudCog,
];

export const productIcons = [LineChart, Layers, Stethoscope, IdCard, BrainCircuit];

export const advantageIcons = [Sparkles, Clock, ShieldCheck, Gauge];

export type LegalKey = "privacy" | "terms" | "security";

export type SiteCopy = {
  nav: {
    links: Array<{ label: string; href: string }>;
    cta: string;
    roiLink: string;
  };
  hero: {
    badge: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustLine: string;
    floatingLeftLabel: string;
    floatingLeftValue: string;
    floatingRightLabel: string;
    floatingRightValue: string;
    previewUrl: string;
    liveLabel: string;
    tabs: Array<{
      id: "ops" | "ai" | "clinic";
      label: string;
      kpis: Array<{ label: string; value: string; delta: string }>;
      chartTitle: string;
      chartPeriod: string;
      bars: number[];
      feedTitle: string;
      feed: Array<{ text: string; time: string }>;
      healthTitle: string;
      health: Array<{ label: string; value: number }>;
    }>;
  };
  trustedLabel: string;
  services: {
    eyebrow: string;
    title: string;
    description: string;
    featuredTag: string;
    items: Array<{
      title: string;
      description: string;
      tag: string;
      featured?: boolean;
    }>;
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: Array<{
      step: string;
      timeline: string;
      title: string;
      description: string;
    }>;
  };
  products: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    statusLabel: string;
    items: Array<{
      id: "crm" | "erp" | "clinic" | "hr" | "ai";
      name: string;
      tagline: string;
      description: string;
      status: string;
      metrics: Array<{ label: string; value: string }>;
      previewTitle: string;
      previewRows: Array<{ label: string; detail: string; badge: string }>;
    }>;
  };
  why: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{ title: string; description: string }>;
  };
  stats: Array<{ value: number; suffix: string; label: string }>;
  roi: {
    eyebrow: string;
    title: string;
    description: string;
    industryLabel: string;
    industries: Array<{ id: string; label: string; multiplier: number; defaultPlan: string }>;
    teamSizeLabel: string;
    manualHoursLabel: string;
    hoursSavedLabel: string;
    monthlySavingsLabel: string;
    recommendedLabel: string;
    cta: string;
    perMonth: string;
    hrsUnit: string;
  };
  cases: {
    eyebrow: string;
    title: string;
    description: string;
    beforeLabel: string;
    afterLabel: string;
    items: Array<{
      sector: string;
      title: string;
      before: string;
      solution: string;
      impact: string;
      metric: string;
      metricLabel: string;
    }>;
  };
  pricing: {
    eyebrow: string;
    title: string;
    description: string;
    popularBadge: string;
    plans: Array<{
      id: string;
      name: string;
      price: string;
      cadence: string;
      description: string;
      features: string[];
      cta: string;
      featured: boolean;
    }>;
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{ question: string; answer: string }>;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    channels: Array<{ label: string; value: string; href?: string }>;
    guaranteeTitle: string;
    guaranteeBody: string;
    selectedPrefix: string;
    clearSelection: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
    };
    validation: {
      nameShort: string;
      companyShort: string;
      emailInvalid: string;
      messageShort: string;
      consentRequired: string;
    };
    consentLabel: string;
    consentPolicyLabel: string;
    submitIdle: string;
    submitBusy: string;
    footnote: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    toastSuccessTitle: string;
    toastSuccessBody: string;
    toastErrorTitle: string;
    toastErrorFallback: string;
  };
  footer: {
    tagline: string;
    origin: string;
    rights: string;
    adminLink: string;
    columns: Array<{
      title: string;
      links: Array<{ label: string; href?: string; legal?: LegalKey; offer?: string }>;
    }>;
    legal: Record<LegalKey, { title: string; updated: string; paragraphs: string[] }>;
  };
};

export const siteCopy: Record<Locale, SiteCopy> = {
  en: {
    nav: {
      links: [
        { label: "Services", href: "#services" },
        { label: "Products", href: "#products" },
        { label: "ROI", href: "#roi" },
        { label: "Pricing", href: "#pricing" },
        { label: "FAQ", href: "#faq" },
      ],
      roiLink: "ROI Calculator",
      cta: "Book a demo",
    },
    hero: {
      badge: "BUILT IN UZBEKISTAN · READY FOR THE WORLD",
      titleLead: "AI automation for ",
      titleAccent: "businesses ready to move faster",
      subtitle:
        "RIVORA designs and ships custom CRM, ERP, clinic platforms, Telegram bots, and multilingual AI assistants—helping Central Asian teams cut manual work in 30 days.",
      primaryCta: "Start your automation",
      secondaryCta: "Explore solutions",
      trustLine: "Free discovery audit · Fixed scope · NDA on request",
      floatingLeftLabel: "AI response speed",
      floatingLeftValue: "0.8s",
      floatingRightLabel: "Tasks automated today",
      floatingRightValue: "1,392",
      previewUrl: "demo / command-center",
      liveLabel: "Demo data",
      tabs: [
        {
          id: "ops",
          label: "Operations",
          kpis: [
            { label: "Pipeline value", value: "$284,120", delta: "+18.4%" },
            { label: "Active clients", value: "1,248", delta: "+6.2%" },
            { label: "Hours saved / mo", value: "3,940", delta: "+24.1%" },
          ],
          chartTitle: "Automation throughput",
          chartPeriod: "Last 12 weeks",
          bars: [38, 54, 46, 72, 61, 88, 76, 96, 84, 100, 92, 98],
          feedTitle: "Live AI activity",
          feed: [
            { text: "AI qualified 12 incoming website & Telegram leads", time: "2m ago" },
            { text: "34 patient bookings auto-confirmed", time: "14m ago" },
            { text: "Invoice & Payme sync completed", time: "38m ago" },
          ],
          healthTitle: "System health",
          health: [
            { label: "CRM pipeline sync", value: 98 },
            { label: "Telegram booking bot", value: 94 },
            { label: "ERP stock bridge", value: 89 },
          ],
        },
        {
          id: "ai",
          label: "AI Qualifier",
          kpis: [
            { label: "Auto-resolved chats", value: "87.4%", delta: "+12.0%" },
            { label: "Qualified leads", value: "418", delta: "+31.5%" },
            { label: "Avg reply latency", value: "0.8s", delta: "-64%" },
          ],
          chartTitle: "UZ / RU / EN conversation volume",
          chartPeriod: "Weekly AI sessions",
          bars: [42, 48, 60, 58, 70, 77, 83, 80, 91, 95, 93, 100],
          feedTitle: "Recent AI handoffs",
          feed: [
            { text: "Booked discovery call in Uzbek for Tashkent clinic", time: "1m ago" },
            { text: "Sent Enterprise price breakdown in Russian", time: "9m ago" },
            { text: "Routed urgent B2B API inquiry to senior engineer", time: "22m ago" },
          ],
          healthTitle: "Language accuracy",
          health: [
            { label: "Uzbek (Lat/Cyr)", value: 95 },
            { label: "Russian", value: 98 },
            { label: "English", value: 99 },
          ],
        },
        {
          id: "clinic",
          label: "Clinic & Bot",
          kpis: [
            { label: "No-show reduction", value: "-43%", delta: "vs manual" },
            { label: "Telegram bookings", value: "612", delta: "+28.9%" },
            { label: "Repeat visits", value: "74%", delta: "+15.3%" },
          ],
          chartTitle: "Daily appointment utilization",
          chartPeriod: "12-day clinic load",
          bars: [55, 62, 68, 74, 71, 82, 86, 84, 90, 94, 92, 97],
          feedTitle: "Patient flow automation",
          feed: [
            { text: "Sent 24h Telegram reminder to 48 patients", time: "4m ago" },
            { text: "Doctor schedule synced with reception CRM", time: "18m ago" },
            { text: "Post-visit NPS feedback collected automatically", time: "45m ago" },
          ],
          healthTitle: "Clinic modules",
          health: [
            { label: "Smart calendar", value: 97 },
            { label: "Reminder dispatch", value: 99 },
            { label: "Billing & receipts", value: 92 },
          ],
        },
      ],
    },
    trustedLabel: "Built for ambitious teams across Central Asia & beyond",
    services: {
      eyebrow: "Services",
      title: "Everything your business needs to operate in sync",
      description:
        "From high-converting web platforms and Telegram bots to custom CRM, ERP, and multilingual AI agents tailored to your exact workflow.",
      featuredTag: "Core",
      items: [
        {
          title: "AI Assistants & Agents",
          description:
            "24/7 multilingual AI assistants in Uzbek, Russian, and English that answer questions, qualify leads, book appointments, and update your CRM automatically.",
          tag: "Most requested",
          featured: true,
        },
        {
          title: "Custom CRM & ERP Systems",
          description:
            "Centralize leads, deals, inventory, procurement, and financial reporting in one tailored operating system built around your team.",
          tag: "Flagship",
          featured: true,
        },
        {
          title: "Telegram Bots & Mini Apps",
          description:
            "Turn Telegram into a full sales, booking, and customer support channel with instant notifications and payment links.",
          tag: "UZ Market Fit",
        },
        {
          title: "Corporate Websites",
          description:
            "Fast, conversion-engineered websites that elevate brand trust and feed leads directly into your sales pipeline.",
          tag: "Web",
        },
        {
          title: "Warehouse & Operations",
          description:
            "Real-time stock tracking, supplier workflows, and automated low-stock alerts across branches.",
          tag: "ERP",
        },
        {
          title: "HR & Onboarding Portals",
          description:
            "Digitize hiring pipelines, employee records, attendance, leave requests, and KPI reviews.",
          tag: "People Ops",
        },
        {
          title: "Team Productivity Analytics",
          description:
            "Clear operational dashboards showing SLA response times, task throughput, and bottleneck alerts.",
          tag: "Analytics",
        },
        {
          title: "Workflow Automation",
          description:
            "Eliminate copy-pasting between spreadsheets, messengers, and accounting with reliable automated pipelines.",
          tag: "Automation",
        },
        {
          title: "API & Payment Integrations",
          description:
            "Connect Payme, Click, Uzum, 1C, IP-telephony, and external APIs into one seamless backend.",
          tag: "Integrations",
        },
        {
          title: "Cloud Infrastructure",
          description:
            "Secure cloud or on-premise deployment with automated backups, monitoring, and zero-downtime updates.",
          tag: "DevOps",
        },
      ],
    },
    process: {
      eyebrow: "How we deliver",
      title: "From manual chaos to a working system in 30 days",
      description:
        "No bloated agency retainers. We ship in focused weekly sprints with transparent milestones and real business metrics.",
      steps: [
        {
          step: "01",
          timeline: "Days 1–3",
          title: "Operational Discovery",
          description:
            "We shadow your current workflow, pinpoint repetitive bottlenecks, and quantify where automation saves the most time and revenue.",
        },
        {
          step: "02",
          timeline: "Days 4–7",
          title: "Architecture & Blueprint",
          description:
            "You receive a clear interactive prototype, data schema, integration map (Telegram, Payme/Click, CRM), and fixed delivery timeline.",
        },
        {
          step: "03",
          timeline: "Weeks 2–3",
          title: "Core Build & Integrations",
          description:
            "Our engineers build your web platform, CRM/ERP modules, and connect your existing databases and payment gateways.",
        },
        {
          step: "04",
          timeline: "Week 3–4",
          title: "AI & Workflow Automation",
          description:
            "We train and connect multilingual AI assistants, smart routing rules, and automated Telegram notifications.",
        },
        {
          step: "05",
          timeline: "Day 30+",
          title: "Launch, Training & SLA",
          description:
            "We onboard your team, monitor live performance, and continuously iterate as your transaction volume scales.",
        },
      ],
    },
    products: {
      eyebrow: "RIVORA Suite",
      title: "Modular software built around your operations",
      description:
        "Deploy a single module or connect the entire RIVORA ecosystem. Every product adapts to your team instead of forcing rigid templates.",
      cta: "Request this module",
      statusLabel: "Architecture",
      items: [
        {
          id: "crm",
          name: "Rivora CRM",
          tagline: "Revenue & lead engine",
          description:
            "Capture every lead from your website, Instagram, and Telegram in one pipeline with automated AI scoring and instant manager alerts.",
          status: "Ready to customize",
          metrics: [
            { label: "Lead capture", value: "Omnichannel" },
            { label: "Response SLA", value: "< 60 sec" },
          ],
          previewTitle: "Active deal pipeline",
          previewRows: [
            { label: "MedLine Clinic · Growth", detail: "Telegram bot + CRM", badge: "$2,400" },
            { label: "SilkRoad Logistics", detail: "Fleet dispatch portal", badge: "$4,800" },
            { label: "Avenue Dental", detail: "AI booking assistant", badge: "$1,900" },
          ],
        },
        {
          id: "erp",
          name: "Rivora ERP",
          tagline: "Inventory & finance control",
          description:
            "Connect multi-branch inventory, supplier procurement, cost accounting, and executive P&L dashboards in real time.",
          status: "Modular deployment",
          metrics: [
            { label: "Stock accuracy", value: "99.4%" },
            { label: "Reporting", value: "Real-time" },
          ],
          previewTitle: "Warehouse & procurement sync",
          previewRows: [
            { label: "Tashkent Hub #1", detail: "1,420 SKUs synced", badge: "Optimal" },
            { label: "Samarkand Branch", detail: "Auto-reorder triggered", badge: "Restock" },
            { label: "Monthly Margin", detail: "Live P&L reconciled", badge: "+14.2%" },
          ],
        },
        {
          id: "clinic",
          name: "Rivora Clinic",
          tagline: "Patient & schedule OS",
          description:
            "Built for private clinics and dental centers: doctor calendars, electronic patient cards, automated Telegram reminders, and cash-desk tracking.",
          status: "Production blueprint",
          metrics: [
            { label: "No-show drop", value: "-43%" },
            { label: "Reminders", value: "Auto Telegram" },
          ],
          previewTitle: "Today's doctor schedule",
          previewRows: [
            {
              label: "09:30 · Dr. Karimov",
              detail: "Patient confirmed via Bot",
              badge: "Confirmed",
            },
            { label: "11:00 · Dr. Azizova", detail: "Follow-up reminder sent", badge: "Scheduled" },
            { label: "14:15 · Diagnostics", detail: "Payme prepayment paid", badge: "Paid" },
          ],
        },
        {
          id: "hr",
          name: "Rivora HR",
          tagline: "People & attendance hub",
          description:
            "Centralize candidate tracking, digital onboarding checklists, shift attendance, leave approvals, and monthly KPI scorecards.",
          status: "Ready to customize",
          metrics: [
            { label: "Onboarding speed", value: "3x faster" },
            { label: "Records", value: "Paperless" },
          ],
          previewTitle: "Team operations snapshot",
          previewRows: [
            { label: "Sales Department", detail: "18/18 active · KPI 94%", badge: "On track" },
            { label: "New Hire Onboarding", detail: "4 of 5 steps completed", badge: "80%" },
            { label: "Leave Requests", detail: "Auto-approved by lead", badge: "Synced" },
          ],
        },
        {
          id: "ai",
          name: "Rivora AI",
          tagline: "Multilingual neural agent",
          description:
            "Train an AI assistant on your price lists, services, and SOPs so it speaks fluently in Uzbek, Russian, and English across web and Telegram.",
          status: "24/7 Live Engine",
          metrics: [
            { label: "Languages", value: "UZ / RU / EN" },
            { label: "Uptime", value: "24/7" },
          ],
          previewTitle: "Live multilingual triage",
          previewRows: [
            { label: "UZ: Assalomu alaykum!", detail: "Booked 15:00 slot in CRM", badge: "0.7s" },
            { label: "RU: Сколько стоит ERP?", detail: "Sent scoped tier & PDF", badge: "0.9s" },
            { label: "EN: API docs available?", detail: "Shared webhook guide", badge: "0.8s" },
          ],
        },
      ],
    },
    why: {
      eyebrow: "Why RIVORA",
      title: "Engineering discipline meets local business reality",
      description:
        "We don't sell generic AI hype. We build reliable systems adapted to Telegram-first communication, local payments, and real operational teams.",
      items: [
        {
          title: "AI where it actually pays off",
          description:
            "Every AI assistant is wired directly into your CRM, calendar, and rules—no hallucinated promises, only measurable conversion and speed.",
        },
        {
          title: "First release in 30 days",
          description:
            "Tight scoping and battle-tested modular architecture mean you launch working software fast instead of waiting six months.",
        },
        {
          title: "Security & data ownership",
          description:
            "Role-based access control, encrypted sessions, private database hosting, and full ownership of your business data and codebase.",
        },
        {
          title: "Built for UZ, RU & EN workflows",
          description:
            "Native support for Telegram, Payme/Click integrations, and trilingual interfaces tailored to Central Asian teams and international clients.",
        },
      ],
    },
    stats: [
      { value: 10, suffix: "+", label: "Core engineering & AI capabilities" },
      { value: 5, suffix: "", label: "Modular RIVORA platforms" },
      { value: 3, suffix: "", label: "Native AI languages (UZ/RU/EN)" },
      { value: 30, suffix: " days", label: "Target first production release" },
    ],
    roi: {
      eyebrow: "ROI Estimator",
      title: "Calculate what manual workflows are costing you",
      description:
        "Adjust your team size and weekly manual admin hours to estimate the monthly capacity and cost RIVORA automation unlocks.",
      industryLabel: "Business vertical",
      industries: [
        { id: "clinic", label: "Private Clinic", multiplier: 1.15, defaultPlan: "Growth" },
        { id: "retail", label: "Retail / E-com", multiplier: 1.1, defaultPlan: "Growth" },
        { id: "b2b", label: "B2B Services", multiplier: 1.0, defaultPlan: "Launch" },
        { id: "logistics", label: "Logistics / ERP", multiplier: 1.35, defaultPlan: "Enterprise" },
      ],
      teamSizeLabel: "Team members handling ops & leads",
      manualHoursLabel: "Manual routine hours / person / week",
      hoursSavedLabel: "Estimated hours reclaimed",
      monthlySavingsLabel: "Estimated monthly value unlocked",
      recommendedLabel: "Recommended starting tier",
      cta: "Claim this automation plan",
      perMonth: "/ mo",
      hrsUnit: "hrs",
    },
    cases: {
      eyebrow: "Example scenarios",
      title: "How RIVORA can change daily operations",
      description:
        "Illustrative before-and-after scenarios for clinics, retail brands, and service teams. These are target outcomes, not guaranteed results.",
      beforeLabel: "Before",
      afterLabel: "With RIVORA",
      items: [
        {
          sector: "Healthcare · Private Clinics",
          title: "Zero-leakage patient booking & reminders",
          before: "Receptionists juggle phone calls, Excel sheets, and forgotten Instagram DMs.",
          solution:
            "Unified Telegram booking bot + Rivora Clinic CRM with 24h automated reminders and doctor slot sync.",
          impact: "Faster booking confirmation and dramatically fewer missed appointments.",
          metric: "↓ No-shows",
          metricLabel: "Target outcome",
        },
        {
          sector: "Sales · B2B & Retail",
          title: "Instant omnichannel lead qualification",
          before: "Leads wait hours for a reply outside working hours and drop off to competitors.",
          solution:
            "24/7 trilingual AI assistant qualifies budget/need within seconds and pushes hot deals straight to managers.",
          impact: "Every inquiry receives an instant, accurate answer in UZ, RU, or EN.",
          metric: "Quick reply",
          metricLabel: "Target outcome",
        },
        {
          sector: "Operations · Distribution & ERP",
          title: "Real-time multi-branch inventory & P&L",
          before: "Managers spend Fridays reconciling spreadsheets across warehouses and 1C.",
          solution:
            "Custom ERP dashboard syncing stock movements, supplier orders, and automated daily Telegram reports.",
          impact: "Leadership sees live margins and low-stock alerts without manual spreadsheets.",
          metric: "↓ Manual work",
          metricLabel: "Target outcome",
        },
        {
          sector: "People · Growing Teams",
          title: "Structured HR onboarding & KPI tracking",
          before: "New hires learn processes chaotically via scattered chats and PDFs.",
          solution:
            "Rivora HR portal with automated onboarding tasks, document vault, and transparent KPI metrics.",
          impact: "Consistent onboarding and clear accountability across departments.",
          metric: "↑ Consistency",
          metricLabel: "Target outcome",
        },
      ],
    },
    pricing: {
      eyebrow: "Transparent pricing",
      title: "Start lean, scale as ROI proves itself",
      description:
        "Choose a clear starting tier or request a custom architecture quote. Every engagement begins with a concrete scope and milestone plan.",
      popularBadge: "Most popular",
      plans: [
        {
          id: "Launch",
          name: "Launch",
          price: "$490",
          cadence: "starting from",
          description:
            "Ideal for businesses needing a high-converting web presence, lead capture, and instant Telegram notifications.",
          features: [
            "High-converting website or landing system",
            "Responsive mobile-first UI",
            "CRM-ready lead capture & Telegram alerts",
            "Multilingual structure (UZ / RU / EN)",
            "Production deployment & SSL setup",
            "30 days post-launch support",
          ],
          cta: "Start with Launch",
          featured: false,
        },
        {
          id: "Growth",
          name: "Growth",
          price: "$1,900",
          cadence: "starting from",
          description:
            "For growing teams ready to connect CRM, Telegram booking/sales bots, and a 24/7 AI assistant.",
          features: [
            "Everything in Launch",
            "Custom CRM or Clinic dashboard",
            "Interactive Telegram bot workflow",
            "Multilingual AI assistant (UZ / RU / EN)",
            "Payme / Click / external API integration",
            "Admin panel & team training",
            "90 days priority support",
          ],
          cta: "Book Growth strategy call",
          featured: true,
        },
        {
          id: "Enterprise",
          name: "Enterprise",
          price: "Custom",
          cadence: "tailored scope",
          description:
            "Full-scale ERP, HR, multi-branch operations platforms, and deep AI workflow automation.",
          features: [
            "Bespoke system architecture & audit",
            "Custom ERP / HR / multi-branch modules",
            "Advanced AI agents & internal copilots",
            "1C, telephony & legacy API bridges",
            "Dedicated cloud or private server deploy",
            "Dedicated engineering pod & SLA",
          ],
          cta: "Discuss Enterprise",
          featured: false,
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Clear answers before we kick off",
      description:
        "Everything founders and operations directors usually ask before starting an automation sprint with RIVORA.",
      items: [
        {
          question: "How fast can we launch the first version?",
          answer:
            "Websites and lead-capture Telegram workflows launch in 7–14 days. Custom CRM, clinic systems, and AI assistants typically reach first production release within 30 days via weekly milestones.",
        },
        {
          question: "Can you integrate with our existing tools (Telegram, Payme, Click, 1C)?",
          answer:
            "Yes. We build clean REST/webhook integrations with Telegram bots, local payment providers, IP-telephony, spreadsheets, and existing accounting or ERP systems.",
        },
        {
          question: "Who owns the code and business data?",
          answer:
            "You do. Your database, customer leads, and custom codebase belong to your company—deployed either on your cloud account or private infrastructure with strict access controls.",
        },
        {
          question: "How well do your AI assistants handle Uzbek and Russian?",
          answer:
            "Our AI pipelines are specifically tuned for natural Uzbek (Latin & Cyrillic), Russian, and English—handling mixed-language queries, price lists, and appointment booking cleanly.",
        },
        {
          question: "Do we need a technical team on our side?",
          answer:
            "No. We handle architecture, development, deployment, and staff onboarding, and give your managers an intuitive admin dashboard.",
        },
        {
          question: "Do you work outside Tashkent and Uzbekistan?",
          answer:
            "Yes. Our core engineering team is based in Tashkent, Uzbekistan, and we deliver remotely for clients across Central Asia, MENA, Europe, and North America.",
        },
      ],
    },
    contact: {
      eyebrow: "Start today",
      title: "Tell us what you want to automate",
      description:
        "Share your bottleneck or desired module. We'll reply within one business day with a clear next step.",
      channels: [
        {
          label: "Email",
          value: "madaminochilov08@gmail.com",
          href: "mailto:madaminochilov08@gmail.com",
        },
        { label: "Telegram", value: "@Madamin_IUT", href: "https://t.me/Madamin_IUT" },
        { label: "Location", value: "Remote team · Tashkent, Uzbekistan" },
      ],
      guaranteeTitle: "What happens next?",
      guaranteeBody:
        "1. We register your request and notify our team · 2. Short workflow discovery call · 3. Scope, timeline and estimate within 2–3 business days.",
      selectedPrefix: "Selected package / module:",
      clearSelection: "Clear",
      fields: {
        nameLabel: "Full name",
        namePlaceholder: "Akmal Karimov",
        companyLabel: "Company",
        companyPlaceholder: "MedLine Clinic",
        emailLabel: "Work email",
        emailPlaceholder: "you@company.uz",
        phoneLabel: "Phone or Telegram",
        phonePlaceholder: "+998 90 123 45 67",
        messageLabel: "What would you like to automate?",
        messagePlaceholder:
          "Briefly describe your team size, current workflow (CRM, clinic bookings, Telegram bot, AI assistant), and your goal...",
      },
      validation: {
        nameShort: "Please enter at least 2 characters for your name.",
        companyShort: "Please enter at least 2 characters for your company.",
        emailInvalid: "Please enter a valid email address.",
        messageShort: "Please write at least 10 characters about your project.",
        consentRequired: "Please confirm your consent to process your inquiry.",
      },
      consentLabel:
        "I agree to the processing of my inquiry details (stored securely and routed to our team via Telegram) under the",
      consentPolicyLabel: "Privacy Policy",
      submitIdle: "Send request",
      submitBusy: "Sending request…",
      footnote: "No obligation · Free initial consultation · NDA available on request",
      successTitle: "Request received!",
      successBody:
        "Your inquiry has been logged in our system and routed to our engineering team. We will reach out shortly.",
      sendAnother: "Send another request",
      toastSuccessTitle: "Request sent!",
      toastSuccessBody: "We received your inquiry and will contact you shortly.",
      toastErrorTitle: "Could not send request",
      toastErrorFallback: "Please check your details and try again.",
    },
    footer: {
      tagline:
        "AI-powered software, CRM/ERP platforms, and workflow automation built for high-velocity teams.",
      origin: "Engineered in Tashkent, Uzbekistan · Serving clients worldwide.",
      rights: "All rights reserved.",
      adminLink: "Admin Portal",
      columns: [
        {
          title: "Products",
          links: [
            { label: "Rivora CRM", href: "#products" },
            { label: "Rivora ERP", href: "#products" },
            { label: "Rivora Clinic", href: "#products" },
            { label: "Rivora HR", href: "#products" },
            { label: "Rivora AI", href: "#products" },
          ],
        },
        {
          title: "Services",
          links: [
            { label: "AI Assistants", href: "#services" },
            { label: "Telegram Bots", href: "#services" },
            { label: "Corporate Websites", href: "#services" },
            { label: "API Integrations", href: "#services" },
            { label: "ROI Calculator", href: "#roi" },
          ],
        },
        {
          title: "Company",
          links: [
            { label: "How it works", href: "#process" },
            { label: "Use cases", href: "#cases" },
            { label: "Pricing", href: "#pricing" },
            { label: "FAQ", href: "#faq" },
            { label: "Contact", href: "#contact" },
          ],
        },
        {
          title: "Trust & Legal",
          links: [
            { label: "Security", legal: "security" },
            { label: "Privacy Policy", legal: "privacy" },
            { label: "Terms of Service", legal: "terms" },
          ],
        },
      ],
      legal: {
        privacy: {
          title: "Privacy Policy",
          updated: "Updated 2026",
          paragraphs: [
            "RIVORA collects only the contact and project details you voluntarily submit through our form (name, company, email, phone/Telegram, and project description) after explicit consent.",
            "Inquiries are stored in our access-controlled Supabase database and dispatched internally via Telegram Bot API so our team can respond to you.",
            "We retain lead records only for active consultation and project delivery (up to 12 months if inactive) and never sell or share them with advertisers. Email madaminochilov08@gmail.com anytime to export or delete your data.",
          ],
        },
        terms: {
          title: "Terms of Service",
          updated: "Updated 2026",
          paragraphs: [
            "Project pricing shown on the RIVORA website represents starting estimates for standard scopes. Final timelines, deliverables, and pricing are confirmed in a written Statement of Work (SOW) after discovery.",
            "All custom software, integrations, and automations delivered under paid agreements grant full operational ownership to the client upon milestone completion as specified in the contract.",
            "Initial discovery consultations are non-binding and can be covered by a mutual NDA upon request.",
          ],
        },
        security: {
          title: "Security & Architecture",
          updated: "SOC-aligned practices",
          paragraphs: [
            "Every RIVORA deployment enforces HTTPS/TLS encryption in transit, strict role-based access control (RBAC), and environment-isolated API credentials.",
            "Admin portals use HttpOnly cookies with server-side session verification, parameterized queries, and validated input schemas.",
            "Enterprise deployments support dedicated cloud VPCs or on-premise servers in Uzbekistan or international regions.",
          ],
        },
      },
    },
  },

  ru: {
    nav: {
      links: [
        { label: "Услуги", href: "#services" },
        { label: "Продукты", href: "#products" },
        { label: "ROI", href: "#roi" },
        { label: "Тарифы", href: "#pricing" },
        { label: "FAQ", href: "#faq" },
      ],
      roiLink: "Калькулятор ROI",
      cta: "Заказать демо",
    },
    hero: {
      badge: "СОЗДАНО В УЗБЕКИСТАНЕ · ДЛЯ БИЗНЕСА ПО ВСЕМУ МИРУ",
      titleLead: "AI-автоматизация для ",
      titleAccent: "компаний, которые растут быстрее",
      subtitle:
        "RIVORA разрабатывает CRM, ERP, системы для клиник, Telegram-ботов и мультиязычных AI-ассистентов — сокращаем ручную работу за 30 дней.",
      primaryCta: "Запустить автоматизацию",
      secondaryCta: "Смотреть решения",
      trustLine: "Бесплатный аудит процессов · Фиксированный этап · NDA по запросу",
      floatingLeftLabel: "Скорость AI-ответа",
      floatingLeftValue: "0.8с",
      floatingRightLabel: "Задач автоматизировано сегодня",
      floatingRightValue: "1,392",
      previewUrl: "demo / command-center",
      liveLabel: "Демо-данные",
      tabs: [
        {
          id: "ops",
          label: "Операции",
          kpis: [
            { label: "Воронка сделок", value: "$284,120", delta: "+18.4%" },
            { label: "Активных клиентов", value: "1,248", delta: "+6.2%" },
            { label: "Сэкономлено часов", value: "3,940", delta: "+24.1%" },
          ],
          chartTitle: "Пропускная способность автоматизации",
          chartPeriod: "Последние 12 недель",
          bars: [38, 54, 46, 72, 61, 88, 76, 96, 84, 100, 92, 98],
          feedTitle: "Активность AI в реальном времени",
          feed: [
            { text: "AI квалифицировал 12 новых лидов с сайта и Telegram", time: "2м назад" },
            { text: "34 записи пациентов подтверждены автоматически", time: "14м назад" },
            { text: "Счета и оплата Payme синхронизированы", time: "38м назад" },
          ],
          healthTitle: "Состояние модулей",
          health: [
            { label: "Синхронизация CRM", value: 98 },
            { label: "Telegram-бот записи", value: 94 },
            { label: "Мост склада ERP", value: 89 },
          ],
        },
        {
          id: "ai",
          label: "AI-менеджер",
          kpis: [
            { label: "Решено без оператора", value: "87.4%", delta: "+12.0%" },
            { label: "Целевых лидов", value: "418", delta: "+31.5%" },
            { label: "Средний ответ", value: "0.8с", delta: "-64%" },
          ],
          chartTitle: "Диалоги на UZ / RU / EN",
          chartPeriod: "Недельная нагрузка AI",
          bars: [42, 48, 60, 58, 70, 77, 83, 80, 91, 95, 93, 100],
          feedTitle: "Последние передачи AI",
          feed: [
            { text: "Назначен созвон на узбекском для клиники в Ташкенте", time: "1м назад" },
            { text: "Отправлена смета тарифа Enterprise на русском", time: "9м назад" },
            { text: "Срочный B2B-запрос по API передан инженеру", time: "22м назад" },
          ],
          healthTitle: "Точность по языкам",
          health: [
            { label: "Узбекский (Lat/Cyr)", value: 95 },
            { label: "Русский", value: 98 },
            { label: "Английский", value: 99 },
          ],
        },
        {
          id: "clinic",
          label: "Клиника и Бот",
          kpis: [
            { label: "Снижение неявок", value: "-43%", delta: "против ручной" },
            { label: "Записи в Telegram", value: "612", delta: "+28.9%" },
            { label: "Повторные визиты", value: "74%", delta: "+15.3%" },
          ],
          chartTitle: "Загрузка расписания клиники",
          chartPeriod: "12 дней работы",
          bars: [55, 62, 68, 74, 71, 82, 86, 84, 90, 94, 92, 97],
          feedTitle: "Автоматизация потока пациентов",
          feed: [
            { text: "Отправлено 48 напоминаний за 24ч в Telegram", time: "4м назад" },
            { text: "График врачей синхронизирован с ресепшеном", time: "18м назад" },
            { text: "Собран NPS-отзыв после приёма автоматически", time: "45м назад" },
          ],
          healthTitle: "Модули клиники",
          health: [
            { label: "Умное расписание", value: 97 },
            { label: "Рассылка напоминаний", value: 99 },
            { label: "Касса и чеки", value: 92 },
          ],
        },
      ],
    },
    trustedLabel: "Создано для растущих компаний Центральной Азии и всего мира",
    services: {
      eyebrow: "Услуги",
      title: "Всё, что нужно бизнесу для слаженной работы",
      description:
        "От продающих сайтов и Telegram-ботов до кастомных CRM, ERP и AI-ассистентов, адаптированных под ваши реальные процессы.",
      featuredTag: "Флагман",
      items: [
        {
          title: "AI-ассистенты и агенты",
          description:
            "Круглосуточные AI-помощники на узбекском, русском и английском: отвечают клиентам, квалифицируют лиды, записывают на приём и обновляют CRM.",
          tag: "Хит продаж",
          featured: true,
        },
        {
          title: "Кастомные CRM и ERP",
          description:
            "Объединяем заявки, сделки, склад, закупки и финансовую аналитику в единую платформу без лишних таблиц и хаоса.",
          tag: "Под ключ",
          featured: true,
        },
        {
          title: "Telegram-боты и Mini Apps",
          description:
            "Запись на услуги, каталог, уведомления и приём оплат прямо внутри Telegram — там, где ваши клиенты уже общаются.",
          tag: "Для рынка УЗ",
        },
        {
          title: "Корпоративные сайты",
          description:
            "Быстрые сайты с высокой конверсией, которые усиливают доверие к бренду и сразу передают заявки в вашу CRM.",
          tag: "Web",
        },
        {
          title: "Склад и операционный учёт",
          description:
            "Контроль остатков по филиалам, движение товаров, закупки и автоматические уведомления о минимальном остатке.",
          tag: "ERP",
        },
        {
          title: "HR и онбординг",
          description:
            "Оцифровка найма, базы сотрудников, табеля, заявок на отпуск и оценки эффективности команды.",
          tag: "People Ops",
        },
        {
          title: "Аналитика продуктивности",
          description:
            "Прозрачные дашборды нагрузки команды, скорости ответа менеджеров и узких мест в процессах.",
          tag: "Аналитика",
        },
        {
          title: "Автоматизация рутины",
          description:
            "Убираем ручной перенос данных между мессенджерами, Excel и учётом с помощью надёжных сценариев.",
          tag: "Процессы",
        },
        {
          title: "API и платёжные интеграции",
          description:
            "Связываем сайт, CRM, Payme, Click, Uzum, 1С, IP-телефонию и внешние сервисы в единую экосистему.",
          tag: "Интеграции",
        },
        {
          title: "Облачная инфраструктура",
          description:
            "Развёртывание в надёжном облаке или на ваших серверах с бэкапами, мониторингом и высокой доступностью.",
          tag: "DevOps",
        },
      ],
    },
    process: {
      eyebrow: "Как мы работаем",
      title: "От ручного хаоса к работающей системе за 30 дней",
      description:
        "Без затянутых сроков и воды. Запускаем проект еженедельными спринтами с понятными этапами и измеримым результатом.",
      steps: [
        {
          step: "01",
          timeline: "Дни 1–3",
          title: "Аудит процессов",
          description:
            "Разбираем, как сейчас устроены заявки, продажи и учёт, находим рутину и считаем точку максимального ROI.",
        },
        {
          step: "02",
          timeline: "Дни 4–7",
          title: "Архитектура и прототип",
          description:
            "Проектируем структуру базы данных, интеграции (Telegram, Payme/Click, CRM) и фиксируем точный план релиза.",
        },
        {
          step: "03",
          timeline: "Недели 2–3",
          title: "Разработка и интеграции",
          description:
            "Создаём веб-платформу, модули CRM/ERP и подключаем существующие каналы коммуникации и оплаты.",
        },
        {
          step: "04",
          timeline: "Неделя 3–4",
          title: "AI и автоматизация",
          description:
            "Обучаем AI-ассистента на ваших услугах и прайсах, настраиваем автораспределение лидов и уведомления.",
        },
        {
          step: "05",
          timeline: "День 30+",
          title: "Запуск и развитие",
          description:
            "Обучаем сотрудников, следим за стабильностью работы и масштабируем функции по мере роста бизнеса.",
        },
      ],
    },
    products: {
      eyebrow: "Экосистема RIVORA",
      title: "Модульный софт под задачи вашего бизнеса",
      description:
        "Запустите один нужный модуль или соберите единую платформу. Каждый продукт гибко настраивается под ваши регламенты.",
      cta: "Запросить этот модуль",
      statusLabel: "Архитектура",
      items: [
        {
          id: "crm",
          name: "Rivora CRM",
          tagline: "Управление продажами",
          description:
            "Собирает все обращения с сайта, Instagram и Telegram в единую воронку с AI-квалификацией и мгновенными алертами менеджерам.",
          status: "Готов к внедрению",
          metrics: [
            { label: "Сбор лидов", value: "Омниканал" },
            { label: "Реакция SLA", value: "< 60 сек" },
          ],
          previewTitle: "Активная воронка сделок",
          previewRows: [
            { label: "MedLine Clinic · Growth", detail: "Telegram-бот + CRM", badge: "$2,400" },
            { label: "SilkRoad Logistics", detail: "Портал диспетчеризации", badge: "$4,800" },
            { label: "Avenue Dental", detail: "AI-ассистент записи", badge: "$1,900" },
          ],
        },
        {
          id: "erp",
          name: "Rivora ERP",
          tagline: "Склад и финансы",
          description:
            "Связывает остатки на складах, закупки, себестоимость и отчёт о прибылях и убытках (P&L) в одном интерфейсе.",
          status: "Модульная сборка",
          metrics: [
            { label: "Точность учёта", value: "99.4%" },
            { label: "Отчётность", value: "Онлайн" },
          ],
          previewTitle: "Синхронизация складов и закупок",
          previewRows: [
            { label: "Склад Ташкент #1", detail: "1,420 SKU синхронизировано", badge: "Норма" },
            { label: "Филиал Самарканд", detail: "Автозаказ сформирован", badge: "Пополнение" },
            { label: "Маржа за месяц", detail: "Сводный P&L обновлён", badge: "+14.2%" },
          ],
        },
        {
          id: "clinic",
          name: "Rivora Clinic",
          tagline: "Операционная система клиники",
          description:
            "Создана для частных клиник и стоматологий: расписание врачей, карты пациентов, авто-напоминания в Telegram и касса.",
          status: "Промышленное решение",
          metrics: [
            { label: "Снижение неявок", value: "-43%" },
            { label: "Напоминания", value: "Авто Telegram" },
          ],
          previewTitle: "Расписание врачей на сегодня",
          previewRows: [
            { label: "09:30 · Др. Каримов", detail: "Подтверждено в боте", badge: "Подтверждён" },
            { label: "11:00 · Др. Азизова", detail: "Напоминание отправлено", badge: "Ожидается" },
            { label: "14:15 · Диагностика", detail: "Предоплата через Payme", badge: "Оплачено" },
          ],
        },
        {
          id: "hr",
          name: "Rivora HR",
          tagline: "Люди и дисциплина",
          description:
            "Централизует подбор кандидатов, чек-листы адаптации, учёт посещаемости, отпуска и прозрачные KPI сотрудников.",
          status: "Готов к внедрению",
          metrics: [
            { label: "Онбординг", value: "В 3x быстрее" },
            { label: "Документы", value: "Без бумаги" },
          ],
          previewTitle: "Срез по команде",
          previewRows: [
            { label: "Отдел продаж", detail: "18/18 на смене · KPI 94%", badge: "В графике" },
            { label: "Адаптация новичка", detail: "4 из 5 шагов пройдено", badge: "80%" },
            { label: "Заявки на отпуск", detail: "Согласовано руководителем", badge: "Синхр." },
          ],
        },
        {
          id: "ai",
          name: "Rivora AI",
          tagline: "Мультиязычный AI-движок",
          description:
            "Обучаем AI на ваших услугах, ценах и регламентах — свободно общается на узбекском, русском и английском 24/7.",
          status: "24/7 Live Engine",
          metrics: [
            { label: "Языки", value: "UZ / RU / EN" },
            { label: "Доступность", value: "24/7" },
          ],
          previewTitle: "Живая обработка диалогов",
          previewRows: [
            {
              label: "UZ: Assalomu alaykum!",
              detail: "Запись на 15:00 создана в CRM",
              badge: "0.7с",
            },
            { label: "RU: Сколько стоит ERP?", detail: "Отправлен расчёт и PDF", badge: "0.9с" },
            { label: "EN: API docs available?", detail: "Отправлена документация", badge: "0.8с" },
          ],
        },
      ],
    },
    why: {
      eyebrow: "Почему RIVORA",
      title: "Инженерный подход под реальность локального бизнеса",
      description:
        "Никакого «AI ради хайпа». Мы строим надёжные системы под Telegram, локальные платежи и реальную нагрузку вашей команды.",
      items: [
        {
          title: "AI там, где он приносит деньги",
          description:
            "Каждый AI-ассистент напрямую связан с CRM, календарём и правилами бизнеса — реальная конверсия и скорость ответа.",
        },
        {
          title: "Первый релиз за 30 дней",
          description:
            "Чёткий scope и модульная архитектура позволяют запустить рабочий продукт за месяц, а не за полгода.",
        },
        {
          title: "Безопасность и владение кодом",
          description:
            "Разграничение прав доступа, шифрование, закрытая база данных — код и клиентская база полностью принадлежат вам.",
        },
        {
          title: "Адаптация под UZ / RU / EN",
          description:
            "Нативная интеграция с Telegram, Payme/Click и поддержка трёх языков для локальных и международных компаний.",
        },
      ],
    },
    stats: [
      { value: 10, suffix: "+", label: "Направлений разработки и AI" },
      { value: 5, suffix: "", label: "Модульных платформ RIVORA" },
      { value: 3, suffix: "", label: "Языка AI-ассистента (UZ/RU/EN)" },
      { value: 30, suffix: " дн.", label: "Целевой срок первого релиза" },
    ],
    roi: {
      eyebrow: "Калькулятор выгоды",
      title: "Посчитайте, сколько стоит ручная рутина",
      description:
        "Укажите размер команды и часы ручной работы в неделю — оцените экономию времени и рекомендуемый формат внедрения.",
      industryLabel: "Сфера бизнеса",
      industries: [
        { id: "clinic", label: "Частная клиника", multiplier: 1.15, defaultPlan: "Growth" },
        { id: "retail", label: "Ритейл / E-com", multiplier: 1.1, defaultPlan: "Growth" },
        { id: "b2b", label: "B2B-услуги", multiplier: 1.0, defaultPlan: "Launch" },
        { id: "logistics", label: "Логистика / ERP", multiplier: 1.35, defaultPlan: "Enterprise" },
      ],
      teamSizeLabel: "Сотрудников в продажах и операционке",
      manualHoursLabel: "Часов рутины на человека в неделю",
      hoursSavedLabel: "Освободим часов команды",
      monthlySavingsLabel: "Потенциальная экономия в месяц",
      recommendedLabel: "Рекомендуемый тариф",
      cta: "Зафиксировать расчёт и обсудить",
      perMonth: "/ мес",
      hrsUnit: "ч",
    },
    cases: {
      eyebrow: "Сценарии внедрения",
      title: "Как RIVORA может изменить ежедневную работу",
      description:
        "Иллюстративные схемы «До и После» для клиник, ритейла и сервисных компаний. Это целевые сценарии, а не гарантированные результаты.",
      beforeLabel: "Было",
      afterLabel: "С RIVORA",
      items: [
        {
          sector: "Медицина · Частные клиники",
          title: "Запись пациентов без потерь и неявок",
          before: "Администраторы разрываются между звонками, Excel и сообщениями в Instagram.",
          solution:
            "Telegram-бот записи + Rivora Clinic CRM с авто-напоминаниями за 24 часа и синхронизацией врачей.",
          impact: "Быстрая запись и резкое сокращение пустых окон в расписании.",
          metric: "↓ Неявки",
          metricLabel: "Целевой результат",
        },
        {
          sector: "Продажи · B2B и Ритейл",
          title: "Мгновенная квалификация лидов 24/7",
          before: "Клиенты ждут ответа часами вечером или в выходные и уходят к конкурентам.",
          solution:
            "Мультиязычный AI-ассистент отвечает за секунды, выясняет запрос и передаёт горячий лид менеджеру.",
          impact: "Каждое обращение мгновенно обрабатывается на UZ, RU или EN.",
          metric: "Быстрый ответ",
          metricLabel: "Целевой результат",
        },
        {
          sector: "Операционка · Склад и Дистрибуция",
          title: "Единый учёт остатков и P&L в реальном времени",
          before: "Менеджеры тратят пятницы на сверку таблиц по разным филиалам и 1С.",
          solution:
            "Кастомный ERP-дашборд с движением товара, закупками и утренней сводкой руководителю в Telegram.",
          impact: "Прозрачная маржа и контроль остатков без ручных отчётов.",
          metric: "↓ Рутина",
          metricLabel: "Целевой результат",
        },
        {
          sector: "Команда · Растущий бизнес",
          title: "Системный онбординг и прозрачные KPI",
          before: "Новые сотрудники учатся хаотично по перепискам и разрозненным файлам.",
          solution:
            "Портал Rivora HR с пошаговой адаптацией, базой документов и понятной аналитикой задач.",
          impact: "Быстрый выход новичков на план и управляемость отделов.",
          metric: "↑ Порядок",
          metricLabel: "Целевой результат",
        },
      ],
    },
    pricing: {
      eyebrow: "Тарифы",
      title: "Начните с точного решения под ваш этап",
      description:
        "Выберите стартовый пакет или запросите индивидуальный расчёт. Перед стартом мы фиксируем точный объём работ и сроки.",
      popularBadge: "Выбор клиентов",
      plans: [
        {
          id: "Launch",
          name: "Launch",
          price: "$490",
          cadence: "от",
          description:
            "Для компаний, которым нужен продающий сайт, форма заявок и мгновенные уведомления в Telegram.",
          features: [
            "Корпоративный сайт или лендинг",
            "Адаптивный дизайн под все экраны",
            "Сбор лидов + уведомления в Telegram",
            "Поддержка языков (UZ / RU / EN)",
            "Деплой, домен и SSL под ключ",
            "30 дней поддержки после запуска",
          ],
          cta: "Выбрать Launch",
          featured: false,
        },
        {
          id: "Growth",
          name: "Growth",
          price: "$1,900",
          cadence: "от",
          description:
            "Для бизнеса, готового объединить CRM, Telegram-бота и круглосуточного AI-ассистента.",
          features: [
            "Всё из тарифа Launch",
            "Кастомная CRM или система для клиники",
            "Интерактивный Telegram-бот",
            "AI-ассистент на UZ / RU / EN",
            "Интеграция Payme / Click / внешних API",
            "Админ-панель и обучение команды",
            "90 дней приоритетной поддержки",
          ],
          cta: "Обсудить тариф Growth",
          featured: true,
        },
        {
          id: "Enterprise",
          name: "Enterprise",
          price: "Custom",
          cadence: "под проект",
          description:
            "Масштабные ERP/HR-платформы, сети филиалов и глубокая автоматизация корпоративных процессов.",
          features: [
            "Индивидуальная архитектура и аудит",
            "Разработка ERP / HR / мультифилиальности",
            "Продвинутые AI-агенты и аналитика",
            "Интеграция с 1С, телефонией и банками",
            "Выделенное облако или сервер клиента",
            "Выделенная команда разработки и SLA",
          ],
          cta: "Запросить Enterprise",
          featured: false,
        },
      ],
    },
    faq: {
      eyebrow: "Вопросы и ответы",
      title: "Важные детали перед стартом проекта",
      description: "Частые вопросы собственников и директоров перед началом работы с RIVORA.",
      items: [
        {
          question: "Как быстро можно запустить первую версию?",
          answer:
            "Сайты и интеграция заявок с Telegram запускаются за 7–14 дней. Кастомные CRM, системы для клиник и AI-ассистенты обычно выходят в первый релиз за 30 дней.",
        },
        {
          question: "Можете ли вы интегрироваться с Telegram, Payme, Click и 1С?",
          answer:
            "Да. Мы подключаем Telegram-ботов, локальные платёжные системы, IP-телефонию, Google Sheets и учётные системы через API и вебхуки.",
        },
        {
          question: "Кому принадлежит код и база клиентов?",
          answer:
            "Полностью вам. База данных, лиды и разработанный программный код принадлежат вашей компании и размещаются под вашим контролем.",
        },
        {
          question: "Насколько качественно AI понимает узбекский и русский языки?",
          answer:
            "Мы настраиваем AI-сценарии с учётом узбекского (латиница и кириллица), русского и английского языков, включая смешанные запросы и ваши прайс-листы.",
        },
        {
          question: "Нужен ли нам штатный IT-специалист?",
          answer:
            "Нет. Мы берём на себя архитектуру, разработку, серверную часть, запуск и обучение ваших сотрудников.",
        },
        {
          question: "Работаете ли вы с компаниями за пределами Узбекистана?",
          answer:
            "Да. Наш центр разработки находится в Ташкенте, но мы работаем с клиентами по всей Центральной Азии, СНГ, Европе и другим рынкам.",
        },
      ],
    },
    contact: {
      eyebrow: "Контакты",
      title: "Расскажите, что нужно автоматизировать",
      description:
        "Опишите вашу задачу или выберите нужный модуль — мы ответим в течение рабочего дня и предложим следующий шаг.",
      channels: [
        {
          label: "Email",
          value: "madaminochilov08@gmail.com",
          href: "mailto:madaminochilov08@gmail.com",
        },
        { label: "Telegram", value: "@Madamin_IUT", href: "https://t.me/Madamin_IUT" },
        { label: "Локация", value: "Работаем удалённо · Ташкент, Узбекистан" },
      ],
      guaranteeTitle: "Что будет дальше?",
      guaranteeBody:
        "1. Заявка фиксируется, команда получает уведомление · 2. Короткий созвон по вашим процессам · 3. Объём работ, сроки и смета в течение 2–3 рабочих дней.",
      selectedPrefix: "Выбранный пакет / модуль:",
      clearSelection: "Сбросить",
      fields: {
        nameLabel: "Ваше имя",
        namePlaceholder: "Акмаль Каримов",
        companyLabel: "Компания",
        companyPlaceholder: "MedLine Clinic",
        emailLabel: "Рабочий email",
        emailPlaceholder: "you@company.uz",
        phoneLabel: "Телефон или Telegram",
        phonePlaceholder: "+998 90 123 45 67",
        messageLabel: "Что вы хотите автоматизировать?",
        messagePlaceholder:
          "Кратко опишите размер команды, текущие процессы (CRM, запись в клинику, Telegram-бот, AI-ассистент) и цель...",
      },
      validation: {
        nameShort: "Введите имя (минимум 2 символа).",
        companyShort: "Укажите название компании (минимум 2 символа).",
        emailInvalid: "Введите корректный email адрес.",
        messageShort: "Опишите задачу подробнее (минимум 10 символов).",
        consentRequired: "Подтвердите согласие на обработку заявки.",
      },
      consentLabel:
        "Я согласен на обработку данных заявки (хранение в БД и уведомление инженеров в Telegram) согласно",
      consentPolicyLabel: "Политике конфиденциальности",
      submitIdle: "Отправить заявку",
      submitBusy: "Отправляем…",
      footnote: "Без обязательств · Бесплатная консультация · NDA по запросу",
      successTitle: "Заявка принята!",
      successBody:
        "Мы уже сохранили ваше обращение и передали его команде инженеров. Свяжемся с вами в ближайшее время.",
      sendAnother: "Отправить ещё одну заявку",
      toastSuccessTitle: "Заявка отправлена!",
      toastSuccessBody: "Мы получили ваш запрос и скоро свяжемся с вами.",
      toastErrorTitle: "Не удалось отправить",
      toastErrorFallback: "Проверьте поля формы и попробуйте снова.",
    },
    footer: {
      tagline:
        "AI-решения, CRM/ERP-платформы и автоматизация процессов для компаний, которым важна скорость.",
      origin: "Создано в Ташкенте, Узбекистан · Работаем по всему миру.",
      rights: "Все права защищены.",
      adminLink: "Админ-панель",
      columns: [
        {
          title: "Продукты",
          links: [
            { label: "Rivora CRM", href: "#products" },
            { label: "Rivora ERP", href: "#products" },
            { label: "Rivora Clinic", href: "#products" },
            { label: "Rivora HR", href: "#products" },
            { label: "Rivora AI", href: "#products" },
          ],
        },
        {
          title: "Услуги",
          links: [
            { label: "AI-ассистенты", href: "#services" },
            { label: "Telegram-боты", href: "#services" },
            { label: "Сайты для бизнеса", href: "#services" },
            { label: "API-интеграции", href: "#services" },
            { label: "Калькулятор ROI", href: "#roi" },
          ],
        },
        {
          title: "Компания",
          links: [
            { label: "Как мы работаем", href: "#process" },
            { label: "Сценарии внедрения", href: "#cases" },
            { label: "Тарифы", href: "#pricing" },
            { label: "FAQ", href: "#faq" },
            { label: "Контакты", href: "#contact" },
          ],
        },
        {
          title: "Документы",
          links: [
            { label: "Безопасность", legal: "security" },
            { label: "Конфиденциальность", legal: "privacy" },
            { label: "Условия работы", legal: "terms" },
          ],
        },
      ],
      legal: {
        privacy: {
          title: "Политика конфиденциальности",
          updated: "Обновлено в 2026",
          paragraphs: [
            "RIVORA собирает только те контактные данные, которые вы добровольно отправляете после явного согласия (имя, компания, email, телефон/Telegram и описание задачи).",
            "Заявки сохраняются в защищённой базе Supabase (с включённым RLS) и пересылаются во внутренний канал команды через Telegram Bot API для оперативного ответа.",
            "Данные хранятся на срок консультации и не дольше 12 месяцев при отсутствии активного проекта, и никогда не передаются рекламным сетям. Для удаления напишите на madaminochilov08@gmail.com.",
          ],
        },
        terms: {
          title: "Условия сотрудничества",
          updated: "Обновлено в 2026",
          paragraphs: [
            "Стоимость, указанная на сайте RIVORA, отражает базовую оценку стандартных пакетов. Точные сроки и бюджет фиксируются в техническом задании после аудита.",
            "Все права на разработанный код и базы данных переходят клиенту в соответствии с договором после завершения этапов.",
            "Первичная консультация ни к чему не обязывает; при необходимости подписываем NDA.",
          ],
        },
        security: {
          title: "Безопасность и архитектура",
          updated: "Стандарты защиты данных",
          paragraphs: [
            "Все системы RIVORA используют шифрование HTTPS/TLS, ролевую модель доступа (RBAC) и изолированное хранение API-ключей.",
            "Админ-панели защищены HttpOnly-сессиями, серверной валидацией схем и проверкой прав на уровне каждого запроса.",
            "Для корпоративных клиентов доступно развёртывание в изолированном облаке или на собственных серверах.",
          ],
        },
      },
    },
  },

  uz: {
    nav: {
      links: [
        { label: "Xizmatlar", href: "#services" },
        { label: "Mahsulotlar", href: "#products" },
        { label: "ROI", href: "#roi" },
        { label: "Tariflar", href: "#pricing" },
        { label: "FAQ", href: "#faq" },
      ],
      roiLink: "ROI Kalkulyator",
      cta: "Demo buyurtma",
    },
    hero: {
      badge: "O‘ZBEKISTONDA YARATILGAN · DUNYO BOZORIGA TAYYOR",
      titleLead: "Tezroq o‘smoqchi bo‘lgan bizneslar uchun ",
      titleAccent: "AI avtomatlashtirish",
      subtitle:
        "RIVORA 30 kun ichida zamonaviy CRM, ERP, klinika tizimlari, Telegram-botlar va ko‘p tilli AI yordamchilarni ishga tushiradi.",
      primaryCta: "Avtomatlashtirishni boshlash",
      secondaryCta: "Yechimlarni ko‘rish",
      trustLine: "Bepul jarayon auditi · Aniq reja · So‘rov bo‘yicha NDA",
      floatingLeftLabel: "AI javob tezligi",
      floatingLeftValue: "0.8s",
      floatingRightLabel: "Bugun bajarilgan vazifalar",
      floatingRightValue: "1,392",
      previewUrl: "demo / command-center",
      liveLabel: "Demo ma’lumotlar",
      tabs: [
        {
          id: "ops",
          label: "Operatsiyalar",
          kpis: [
            { label: "Savdo hajmi", value: "$284,120", delta: "+18.4%" },
            { label: "Faol mijozlar", value: "1,248", delta: "+6.2%" },
            { label: "Tejalgan soatlar", value: "3,940", delta: "+24.1%" },
          ],
          chartTitle: "Avtomatlashtirish unumdorligi",
          chartPeriod: "Oxirgi 12 hafta",
          bars: [38, 54, 46, 72, 61, 88, 76, 96, 84, 100, 92, 98],
          feedTitle: "Jonli AI faoliyati",
          feed: [
            { text: "AI sayt va Telegramdan kelgan 12 ta lidni saraladi", time: "2d oldin" },
            { text: "34 ta bemor qabuli avtomatik tasdiqlandi", time: "14d oldin" },
            { text: "Hisob-faktura va Payme sinxronizatsiyasi yakunlandi", time: "38d oldin" },
          ],
          healthTitle: "Tizim holati",
          health: [
            { label: "CRM sinxronizatsiyasi", value: 98 },
            { label: "Telegram qabul boti", value: 94 },
            { label: "ERP ombor ko‘prigi", value: 89 },
          ],
        },
        {
          id: "ai",
          label: "AI Menejer",
          kpis: [
            { label: "Avto-hal qilingan", value: "87.4%", delta: "+12.0%" },
            { label: "Sifatli lidlar", value: "418", delta: "+31.5%" },
            { label: "O‘rtacha javob", value: "0.8s", delta: "-64%" },
          ],
          chartTitle: "UZ / RU / EN suhbatlar oqimi",
          chartPeriod: "Haftalik AI sessiyalar",
          bars: [42, 48, 60, 58, 70, 77, 83, 80, 91, 95, 93, 100],
          feedTitle: "So‘nggi AI uzatmalari",
          feed: [
            {
              text: "Toshkent klinikasi uchun o‘zbek tilida uchrashuv belgilandi",
              time: "1d oldin",
            },
            { text: "Rus tilida Enterprise tarif hisobi yuborildi", time: "9d oldin" },
            { text: "Muhim B2B API so‘rovi katta muhandisga yo‘naltirildi", time: "22d oldin" },
          ],
          healthTitle: "Til aniqligi",
          health: [
            { label: "O‘zbek (Lotin/Kirill)", value: 95 },
            { label: "Rus tili", value: 98 },
            { label: "Ingliz tili", value: 99 },
          ],
        },
        {
          id: "clinic",
          label: "Klinika va Bot",
          kpis: [
            { label: "Kelmay qolish", value: "-43%", delta: "qo‘lda boshqaruvga nisbatan" },
            { label: "Telegram qabullar", value: "612", delta: "+28.9%" },
            { label: "Qayta tashriflar", value: "74%", delta: "+15.3%" },
          ],
          chartTitle: "Klinika qabul yuklamasi",
          chartPeriod: "12 kunlik ko‘rsatkich",
          bars: [55, 62, 68, 74, 71, 82, 86, 84, 90, 94, 92, 97],
          feedTitle: "Bemorlar oqimi avtomatizatsiyasi",
          feed: [
            { text: "48 nafar bemorga 24 soatlik Telegram eslatma yuborildi", time: "4d oldin" },
            { text: "Shifokorlar jadvali registratura bilan sinxronlandi", time: "18d oldin" },
            { text: "Qabuldan so‘ng NPS fikr-mulohazasi yig‘ildi", time: "45d oldin" },
          ],
          healthTitle: "Klinika modullari",
          health: [
            { label: "Aqlli jadval", value: 97 },
            { label: "Eslatmalar tizimi", value: 99 },
            { label: "Kassa va cheklar", value: 92 },
          ],
        },
      ],
    },
    trustedLabel: "Markaziy Osiyo va jahon bizneslari uchun ishlab chiqilgan",
    services: {
      eyebrow: "Xizmatlar",
      title: "Biznesingiz uyg‘un ishlashi uchun barcha yechimlar",
      description:
        "Yuqori konversiyali saytlar va Telegram-botlardan tortib, biznesingizga moslashtirilgan CRM, ERP va AI agentlargacha.",
      featuredTag: "Asosiy",
      items: [
        {
          title: "AI Yordamchi va Agentlar",
          description:
            "O‘zbek, rus va ingliz tillarida 24/7 ishlaydigan AI: savollarga javob beradi, lidlarni saralaydi, qabulga yozadi va CRMni yangilaydi.",
          tag: "Eng ommabop",
          featured: true,
        },
        {
          title: "Maxsus CRM va ERP Tizimlar",
          description:
            "Buyurtmalar, mijozlar, ombor, xaridlar va moliyaviy hisobotlarni bitta qulay operatsion tizimda birlashtiring.",
          tag: "Flagman",
          featured: true,
        },
        {
          title: "Telegram Botlar va Mini Apps",
          description:
            "Qabulga yozilish, katalog, bildirishnomalar va to‘lovlarni to‘g‘ridan-to‘g‘ri Telegram ichida yo‘lga qo‘ying.",
          tag: "UZ Bozori",
        },
        {
          title: "Korporativ Veb-saytlar",
          description:
            "Brend nufuzini oshiradigan va murojaatlarni to‘g‘ri CRM tizimingizga uzatadigan tezkor saytlar.",
          tag: "Web",
        },
        {
          title: "Ombor va Operatsiyalar",
          description:
            "Filiallar bo‘yicha qoldiq nazorati, ta’minot zanjiri va kamaygan tovarlar haqida avtomatik ogohlantirishlar.",
          tag: "ERP",
        },
        {
          title: "HR va Onboarding Portali",
          description:
            "Ishga olish, xodimlar bazasi, davomat, ta’tillar va KPI samaradorligini raqamlashtiring.",
          tag: "People Ops",
        },
        {
          title: "Jamoa Samaradorligi Analitikasi",
          description:
            "Menejerlarning javob tezligi, vazifalar bajarilishi va jarayondagi sust nuqtalarni aniq ko‘rsatuvchi panel.",
          tag: "Analitika",
        },
        {
          title: "Jarayonlarni Avtomatlashtirish",
          description:
            "Messenjerlar, Excel va hisob tizimlari o‘rtasida qo‘lda ma’lumot ko‘chirishni butunlay to‘xtating.",
          tag: "Avtomatika",
        },
        {
          title: "API va To‘lov Integratsiyalari",
          description: "Sayt, CRM, Payme, Click, Uzum, 1C va IP-telefoniyani yagona tizimga ulang.",
          tag: "Integratsiya",
        },
        {
          title: "Bulutli Infratuzilma",
          description:
            "Avtomatik zaxira nusxalari, monitoring va uzluksiz ishlash kafolati bilan bulutda yoki shaxsiy serverda joylashtirish.",
          tag: "DevOps",
        },
      ],
    },
    process: {
      eyebrow: "Ish jarayoni",
      title: "Qo‘lda boshqaruvdan tayyor tizimgacha — 30 kunda",
      description:
        "Ortiqcha cho‘zilishlarsiz. Haftalik aniq bosqichlar va o‘lchanadigan natija bilan ishlaymiz.",
      steps: [
        {
          step: "01",
          timeline: "1–3-kunlar",
          title: "Jarayonlar Auditi",
          description:
            "Biznesingizdagi murojaatlar, savdo va hisob oqimini o‘rganib, avtomatlashtirish eng ko‘p foyda beradigan nuqtalarni aniqlaymiz.",
        },
        {
          step: "02",
          timeline: "4–7-kunlar",
          title: "Arxitektura va Reja",
          description:
            "Ma’lumotlar tuzilmasi, integratsiyalar xaritasi (Telegram, Payme/Click, CRM) va aniq muddatlarni tasdiqlaymiz.",
        },
        {
          step: "03",
          timeline: "2–3-haftalar",
          title: "Ishlab chiqish va Ulanish",
          description:
            "Veb-platforma, CRM/ERP modullarini yaratamiz va mavjud to‘lov hamda aloqa kanallarini ulaymiz.",
        },
        {
          step: "04",
          timeline: "3–4-haftalar",
          title: "AI va Avtomatlashtirish",
          description:
            "AI yordamchini xizmatlaringizga o‘rgatamiz, lidlarni avtomatik taqsimlash va bildirishnomalarni sozlaymiz.",
        },
        {
          step: "05",
          timeline: "30-kundan",
          title: "Ishga tushirish va Qo‘llab-quvvatlash",
          description:
            "Jamoangizni o‘qitamiz, tizim barqarorligini kuzatamiz va biznesingiz o‘sishi bilan yangi imkoniyatlar qo‘shamiz.",
        },
      ],
    },
    products: {
      eyebrow: "RIVORA Tizimlari",
      title: "Biznesingizga moslashadigan modulli dasturlar",
      description:
        "Bitta moduldan boshlang yoki to‘liq ekotizimni ulang. Har bir mahsulot sizning ish tartibingizga moslashtiriladi.",
      cta: "Ushbu modulni so‘rash",
      statusLabel: "Arxitektura",
      items: [
        {
          id: "crm",
          name: "Rivora CRM",
          tagline: "Savdo va lidlar markazi",
          description:
            "Sayt, Instagram va Telegramdan kelgan barcha murojaatlarni bitta voronkaga jamlab, AI yordamida saralaydi.",
          status: "Joriy etishga tayyor",
          metrics: [
            { label: "Lidlar yig‘ish", value: "Omnikanal" },
            { label: "Javob vaqti", value: "< 60 soniya" },
          ],
          previewTitle: "Faol savdo voronkasi",
          previewRows: [
            { label: "MedLine Clinic · Growth", detail: "Telegram-bot + CRM", badge: "$2,400" },
            { label: "SilkRoad Logistics", detail: "Dispetcher portali", badge: "$4,800" },
            { label: "Avenue Dental", detail: "AI qabul yordamchisi", badge: "$1,900" },
          ],
        },
        {
          id: "erp",
          name: "Rivora ERP",
          tagline: "Ombor va moliya nazorati",
          description:
            "Filiallar ombori, xaridlar, tannarx hisobi va foyda-zarar (P&L) hisobotlarini real vaqtda birlashtiradi.",
          status: "Modulli yechim",
          metrics: [
            { label: "Ombor aniqligi", value: "99.4%" },
            { label: "Hisobotlar", value: "Real vaqtda" },
          ],
          previewTitle: "Ombor va xarid sinxronizatsiyasi",
          previewRows: [
            { label: "Toshkent Ombor #1", detail: "1,420 SKU sinxronlandi", badge: "Optimal" },
            { label: "Samarqand Filiali", detail: "Avto-buyurtma yaratildi", badge: "To‘ldirish" },
            { label: "Oylik Marja", detail: "Jonli P&L hisoblandi", badge: "+14.2%" },
          ],
        },
        {
          id: "clinic",
          name: "Rivora Clinic",
          tagline: "Klinika boshqaruv tizimi",
          description:
            "Xususiy klinikalar va stomatologiyalar uchun: shifokorlar jadvali, bemor kartasi, Telegram eslatmalari va kassa.",
          status: "Tayyor tizim",
          metrics: [
            { label: "Kelmay qolish", value: "-43%" },
            { label: "Eslatmalar", value: "Avto Telegram" },
          ],
          previewTitle: "Bugungi shifokorlar jadvali",
          previewRows: [
            {
              label: "09:30 · Dr. Karimov",
              detail: "Bot orqali tasdiqlandi",
              badge: "Tasdiqlangan",
            },
            { label: "11:00 · Dr. Azizova", detail: "Eslatma yuborildi", badge: "Rejada" },
            { label: "14:15 · Diagnostika", detail: "Payme oldindan to‘lov", badge: "To‘langan" },
          ],
        },
        {
          id: "hr",
          name: "Rivora HR",
          tagline: "Xodimlar va KPI markazi",
          description:
            "Nomzodlarni saralash, yangi xodimlarni moslashtirish, davomat, ta’tillar va oylik KPI ko‘rsatkichlarini boshqarish.",
          status: "Joriy etishga tayyor",
          metrics: [
            { label: "Moslashish tezligi", value: "3x tezroq" },
            { label: "Hujjatlar", value: "Qog‘ozsiz" },
          ],
          previewTitle: "Jamoa holati",
          previewRows: [
            { label: "Savdo bo‘limi", detail: "18/18 ishda · KPI 94%", badge: "Rejada" },
            { label: "Yangi xodim", detail: "5 bosqichdan 4 tasi tayyor", badge: "80%" },
            {
              label: "Ta’til so‘rovlari",
              detail: "Rahbar tomonidan tasdiqlandi",
              badge: "Sinxron",
            },
          ],
        },
        {
          id: "ai",
          name: "Rivora AI",
          tagline: "Ko‘p tilli AI yordamchi",
          description:
            "Narxnoma va xizmatlaringiz asosida o‘qitilgan AI sayt va Telegramda o‘zbek, rus hamda ingliz tillarida 24/7 javob beradi.",
          status: "24/7 Jonli Dvigatel",
          metrics: [
            { label: "Tillar", value: "UZ / RU / EN" },
            { label: "Ish vaqti", value: "24/7" },
          ],
          previewTitle: "Jonli ko‘p tilli muloqot",
          previewRows: [
            {
              label: "UZ: Assalomu alaykum!",
              detail: "15:00 ga qabul CRMga yozildi",
              badge: "0.7s",
            },
            {
              label: "RU: Сколько стоит ERP?",
              detail: "Narx hisobi va PDF yuborildi",
              badge: "0.9s",
            },
            {
              label: "EN: API docs available?",
              detail: "Webhook qo‘llanmasi berildi",
              badge: "0.8s",
            },
          ],
        },
      ],
    },
    why: {
      eyebrow: "Nega RIVORA",
      title: "Muhandislik sifati va mahalliy bozor tajribasi",
      description:
        "Shunchaki chiroyli va’dalar emas — Telegram, mahalliy to‘lovlar va jamoangizning kundalik ishiga mos barqaror tizimlar quramiz.",
      items: [
        {
          title: "Foyda keltiradigan joyda AI",
          description:
            "Har bir AI yordamchi CRM, taqvim va biznes qoidalariga bog‘lanadi — aniq konversiya va tezkor xizmat.",
        },
        {
          title: "30 kunda birinchi reliz",
          description:
            "Aniq vazifalar doirasi va tayyor modullar tufayli yarim yil kutmasdan bir oy ichida ishlaydigan tizim olasiz.",
        },
        {
          title: "Xavfsizlik va to‘liq egalik",
          description:
            "Rollar bo‘yicha kirish nazorati, shifrlash va yopiq ma’lumotlar bazasi — kod va mijozlar bazasi 100% sizga tegishli.",
        },
        {
          title: "UZ, RU va EN jarayonlari uchun",
          description:
            "Telegram, Payme/Click integratsiyalari va uch tilda ishlovchi interfeys ham mahalliy, ham xalqaro bizneslar uchun.",
        },
      ],
    },
    stats: [
      { value: 10, suffix: "+", label: "Texnologik va AI yo‘nalishlar" },
      { value: 5, suffix: "", label: "Modulli RIVORA platformalari" },
      { value: 3, suffix: "", label: "AI tillari (UZ / RU / EN)" },
      { value: 30, suffix: " kun", label: "Birinchi reliz muddati" },
    ],
    roi: {
      eyebrow: "ROI Kalkulyator",
      title: "Qo‘lda qilinadigan ishlar qanchaga tushayotganini hisoblang",
      description:
        "Jamoa hajmi va haftalik qo‘lda bajariladigan soatlarni kiriting — RIVORA qancha vaqt va mablag‘ tejashini ko‘ring.",
      industryLabel: "Biznes yo‘nalishi",
      industries: [
        { id: "clinic", label: "Xususiy klinika", multiplier: 1.15, defaultPlan: "Growth" },
        { id: "retail", label: "Riteyl / E-com", multiplier: 1.1, defaultPlan: "Growth" },
        { id: "b2b", label: "B2B xizmatlar", multiplier: 1.0, defaultPlan: "Launch" },
        { id: "logistics", label: "Logistika / ERP", multiplier: 1.35, defaultPlan: "Enterprise" },
      ],
      teamSizeLabel: "Savdo va operatsiyadagi xodimlar soni",
      manualHoursLabel: "Har bir xodimning haftalik rutinasiga ketadigan soat",
      hoursSavedLabel: "Tejaladigan oylik jamoa soati",
      monthlySavingsLabel: "Oylik iqtisodiy samara",
      recommendedLabel: "Tavsiya etilgan tarif",
      cta: "Ushbu rejani muhokama qilish",
      perMonth: "/ oy",
      hrsUnit: "soat",
    },
    cases: {
      eyebrow: "Namunaviy stsenariylar",
      title: "RIVORA kundalik ishni qanday o‘zgartirishi mumkin",
      description:
        "Klinikalar, savdo va xizmat ko‘rsatish jamoalari uchun «Avval va Keyin» ko‘rinishidagi namunaviy stsenariylar. Bu maqsadli natijalar, kafolatlangan natija emas.",
      beforeLabel: "Avval",
      afterLabel: "RIVORA bilan",
      items: [
        {
          sector: "Tibbiyot · Xususiy klinikalar",
          title: "Yo‘qotishsiz qabul va avto-eslatmalar",
          before:
            "Administratorlar qo‘ng‘iroqlar, Excel va Instagram xabarlari orasida chalg‘iydi.",
          solution:
            "Telegram qabul boti + Rivora Clinic CRM 24 soatlik eslatmalar va shifokorlar jadvali bilan.",
          impact: "Tezroq qabulga yozish va bemor kelmay qolishining keskin kamayishi.",
          metric: "↓ Kelmaslik",
          metricLabel: "Maqsadli natija",
        },
        {
          sector: "Savdo · B2B va Riteyl",
          title: "24/7 tezkor lid saralash",
          before: "Mijozlar kechqurun yoki dam olish kuni javob kutib raqobatchiga ketib qoladi.",
          solution:
            "Uch tilli AI yordamchi soniyalar ichida javob beradi, ehtiyojni aniqlaydi va tayyor lidni menejerga uzatadi.",
          impact: "Har bir murojaatga UZ, RU yoki EN tilida darhol aniq javob.",
          metric: "Tez javob",
          metricLabel: "Maqsadli natija",
        },
        {
          sector: "Operatsiyalar · Ombor va Distribyutsiya",
          title: "Filiallar ombori va foyda nazorati",
          before:
            "Menejerlar juma kunlarini filiallar va 1C jadvallarini solishtirishga sarflaydi.",
          solution:
            "Tovar harakati, xaridlar va rahbar uchun kunlik Telegram hisobotli maxsus ERP panel.",
          impact: "Qo‘lda hisobotlarsiz jonli marja va qoldiq nazorati.",
          metric: "↓ Qo‘lda ish",
          metricLabel: "Maqsadli natija",
        },
        {
          sector: "Jamoa · O‘sayotgan biznes",
          title: "Tizimli HR moslashuv va KPI",
          before: "Yangi xodimlar ishni tartibsiz chatlar va fayllar orqali o‘rganadi.",
          solution:
            "Qadamba-qadam onboarding, hujjatlar ombori va shaffof KPI ko‘rsatkichli Rivora HR portali.",
          impact: "Yangi xodimlarning tez natijaga chiqishi va aniq nazorat.",
          metric: "↑ Tezlik",
          metricLabel: "Maqsadli natija",
        },
      ],
    },
    pricing: {
      eyebrow: "Shaffof narxlar",
      title: "Biznesingiz bosqichiga mos paketdan boshlang",
      description:
        "Tayyor boshlang‘ich paketni tanlang yoki individual loyiha hisobini so‘rang. Boshlashdan oldin aniq muddat va hajmni kelishamiz.",
      popularBadge: "Eng ko‘p tanlangan",
      plans: [
        {
          id: "Launch",
          name: "Launch",
          price: "$490",
          cadence: "dan",
          description:
            "Yuqori konversiyali sayt, murojaatlar formasi va Telegramga tezkor bildirishnomalar kerak bo‘lgan bizneslar uchun.",
          features: [
            "Korporativ sayt yoki lending sahifa",
            "Barcha qurilmalarga mos dizayn",
            "Lidlar formasi + Telegram xabarnoma",
            "Ko‘p tilli tuzilma (UZ / RU / EN)",
            "Domen, SSL va serverga joylash",
            "Ishga tushgach 30 kunlik yordam",
          ],
          cta: "Launch bilan boshlash",
          featured: false,
        },
        {
          id: "Growth",
          name: "Growth",
          price: "$1,900",
          cadence: "dan",
          description:
            "CRM, Telegram-bot va 24/7 AI yordamchini bitta tizimga ulashga tayyor o‘sayotgan bizneslar uchun.",
          features: [
            "Launch paketidagi barcha imkoniyatlar",
            "Maxsus CRM yoki Klinika boshqaruv tizimi",
            "Interaktiv Telegram-bot",
            "UZ / RU / EN tillarida AI yordamchi",
            "Payme / Click / tashqi API integratsiyasi",
            "Admin-panel va jamoani o‘qitish",
            "90 kunlik ustuvor qo‘llab-quvvatlash",
          ],
          cta: "Growth strategiyasini muhokama qilish",
          featured: true,
        },
        {
          id: "Enterprise",
          name: "Enterprise",
          price: "Kelishuv",
          cadence: "individual loyiha",
          description:
            "Katta ERP/HR platformalar, filiallar tarmog‘i va murakkab korporativ avtomatlashtirish uchun.",
          features: [
            "Individual tizim arxitekturasi va audit",
            "ERP / HR / ko‘p filialli modullar",
            "Murakkab AI agentlar va analitika",
            "1C, telefoniya va bank tizimlari bilan integratsiya",
            "Maxsus bulut yoki shaxsiy serverda joylash",
            "Alohida muhandislar jamoasi va SLA",
          ],
          cta: "Enterprise muhokamasi",
          featured: false,
        },
      ],
    },
    faq: {
      eyebrow: "Ko‘p beriladigan savollar",
      title: "Loyiha boshlashdan oldingi muhim savollar",
      description:
        "RIVORA bilan hamkorlikni boshlashdan avval rahbarlar eng ko‘p beradigan savollar.",
      items: [
        {
          question: "Birinchi versiyani qanchalik tez ishga tushirish mumkin?",
          answer:
            "Saytlar va Telegram lid-tizimlari 7–14 kunda tayyor bo‘ladi. Maxsus CRM, klinika tizimlari va AI yordamchilar odatda 30 kun ichida birinchi relizga chiqadi.",
        },
        {
          question: "Telegram, Payme, Click va 1C bilan ulay olasizmi?",
          answer:
            "Ha. Biz Telegram-botlar, mahalliy to‘lov tizimlari, IP-telefoniya, Google Sheets va mavjud hisob dasturlarini API orqali to‘liq integratsiya qilamiz.",
        },
        {
          question: "Kod va mijozlar bazasi kimga tegishli bo‘ladi?",
          answer:
            "To‘liq sizga. Ma’lumotlar bazasi, mijozlar ro‘yxati va ishlab chiqilgan kod shartnoma asosida kompaniyangiz mulki hisoblanadi.",
        },
        {
          question: "AI yordamchilar o‘zbek va rus tillarini qanchalik yaxshi tushunadi?",
          answer:
            "AI tizimlarimiz o‘zbek (lotin va kirill), rus va ingliz tillariga, jumladan aralash murojaatlar hamda sizning narxnomangizga maxsus moslashtiriladi.",
        },
        {
          question: "Biz tomonda IT-mutaxassis bo‘lishi shartmi?",
          answer:
            "Yo‘q. Arxitektura, dasturlash, serverga joylash va xodimlaringizni o‘qitishni to‘liq o‘z zimmamizga olamiz.",
        },
        {
          question: "O‘zbekistondan tashqaridagi kompaniyalar bilan ham ishlaysizmi?",
          answer:
            "Ha. Muhandislik markazimiz Toshkentda joylashgan bo‘lsa-da, Markaziy Osiyo, Yevropa va boshqa hududlardagi bizneslar bilan masofadan ishlaymiz.",
        },
      ],
    },
    contact: {
      eyebrow: "Bog‘lanish",
      title: "Nimani avtomatlashtirmoqchisiz?",
      description:
        "Vazifangizni yozib qoldiring — bir ish kuni ichida aloqaga chiqib, keyingi qadamni taklif qilamiz.",
      channels: [
        {
          label: "Email",
          value: "madaminochilov08@gmail.com",
          href: "mailto:madaminochilov08@gmail.com",
        },
        { label: "Telegram", value: "@Madamin_IUT", href: "https://t.me/Madamin_IUT" },
        { label: "Joylashuv", value: "Masofaviy · Toshkent, O‘zbekiston" },
      ],
      guaranteeTitle: "Keyingi qadamlar:",
      guaranteeBody:
        "1. Murojaat qayd etiladi, jamoa xabardor qilinadi · 2. Jarayonlar bo‘yicha qisqa suhbat · 3. 2–3 ish kuni ichida ish hajmi, muddat va smeta.",
      selectedPrefix: "Tanlangan paket / modul:",
      clearSelection: "Tozalash",
      fields: {
        nameLabel: "Ism-familiya",
        namePlaceholder: "Akmal Karimov",
        companyLabel: "Kompaniya",
        companyPlaceholder: "MedLine Clinic",
        emailLabel: "Ishchi email",
        emailPlaceholder: "you@company.uz",
        phoneLabel: "Telefon yoki Telegram",
        phonePlaceholder: "+998 90 123 45 67",
        messageLabel: "Qaysi jarayonni avtomatlashtirmoqchisiz?",
        messagePlaceholder:
          "Jamoa soni, hozirgi jarayon (CRM, klinika qabuli, Telegram-bot, AI yordamchi) va maqsadingiz haqida qisqacha yozing...",
      },
      validation: {
        nameShort: "Ismingiz kamida 2 ta belgidan iborat bo‘lishi kerak.",
        companyShort: "Kompaniya nomini kiriting (kamida 2 ta belgi).",
        emailInvalid: "To‘g‘ri email manzilini kiriting.",
        messageShort: "Loyiha haqida kamida 10 ta belgi yozing.",
        consentRequired: "Ma’lumotlarni qayta ishlashga rozilikni tasdiqlang.",
      },
      consentLabel:
        "Ariza ma’lumotlarini qayta ishlashga (bazada saqlash va jamoaga Telegram orqali yuborishga) roziman —",
      consentPolicyLabel: "Maxfiylik siyosati",
      submitIdle: "So‘rov yuborish",
      submitBusy: "Yuborilmoqda…",
      footnote: "Majburiyatsiz · Bepul maslahat · So‘rov bo‘yicha NDA",
      successTitle: "So‘rov qabul qilindi!",
      successBody:
        "Murojaatingiz tizimimizga saqlandi va muhandislar jamoasiga yuborildi. Tez orada siz bilan bog‘lanamiz.",
      sendAnother: "Yana so‘rov yuborish",
      toastSuccessTitle: "So‘rov yuborildi!",
      toastSuccessBody: "Murojaatingizni oldik, tez orada bog‘lanamiz.",
      toastErrorTitle: "Yuborib bo‘lmadi",
      toastErrorFallback: "Ma’lumotlarni tekshirib, qayta urinib ko‘ring.",
    },
    footer: {
      tagline:
        "Tezkor bizneslar uchun AI dasturlar, CRM/ERP platformalar va jarayonlarni avtomatlashtirish.",
      origin: "Toshkent, O‘zbekistonda yaratilgan · Dunyo bo‘ylab xizmat ko‘rsatamiz.",
      rights: "Barcha huquqlar himoyalangan.",
      adminLink: "Admin panel",
      columns: [
        {
          title: "Mahsulotlar",
          links: [
            { label: "Rivora CRM", href: "#products" },
            { label: "Rivora ERP", href: "#products" },
            { label: "Rivora Clinic", href: "#products" },
            { label: "Rivora HR", href: "#products" },
            { label: "Rivora AI", href: "#products" },
          ],
        },
        {
          title: "Xizmatlar",
          links: [
            { label: "AI Yordamchilar", href: "#services" },
            { label: "Telegram Botlar", href: "#services" },
            { label: "Korporativ Saytlar", href: "#services" },
            { label: "API Integratsiyalar", href: "#services" },
            { label: "ROI Kalkulyator", href: "#roi" },
          ],
        },
        {
          title: "Kompaniya",
          links: [
            { label: "Ish jarayoni", href: "#process" },
            { label: "Amaliy yechimlar", href: "#cases" },
            { label: "Tariflar", href: "#pricing" },
            { label: "FAQ", href: "#faq" },
            { label: "Aloqa", href: "#contact" },
          ],
        },
        {
          title: "Xavfsizlik",
          links: [
            { label: "Xavfsizlik", legal: "security" },
            { label: "Maxfiylik siyosati", legal: "privacy" },
            { label: "Foydalanish shartlari", legal: "terms" },
          ],
        },
      ],
      legal: {
        privacy: {
          title: "Maxfiylik siyosati",
          updated: "2026-yil yangilangan",
          paragraphs: [
            "RIVORA faqat sizning aniq roziligingiz asosida yuborilgan ma’lumotlarni (ism, kompaniya, email, telefon/Telegram va loyiha tavsifi) qabul qiladi.",
            "Murojaatlar RLS bilan himoyalangan Supabase bazasida saqlanadi va tezkor javob berish uchun Telegram Bot API orqali muhandislar jamoamizga yuboriladi.",
            "Ma’lumotlar maslahat davrida (faol bo‘lmasa ko‘pi bilan 12 oy) saqlanadi va uchinchi shaxslarga sotilmaydi. O‘chirish uchun madaminochilov08@gmail.com manziliga yozing.",
          ],
        },
        terms: {
          title: "Foydalanish shartlari",
          updated: "2026-yil yangilangan",
          paragraphs: [
            "Saytda ko‘rsatilgan narxlar standart loyihalar uchun boshlang‘ich hisobdir. Yakuniy muddat va byudjet auditdan so‘ng shartnomada belgilanadi.",
            "Pullik shartnoma doirasida yaratilgan dasturiy ta’minot va ma’lumotlar bazasi belgilangan bosqichlar yakunida mijoz mulkiga o‘tadi.",
            "Dastlabki maslahat majburiyatsiz va so‘rov bo‘yicha NDA asosida o‘tkaziladi.",
          ],
        },
        security: {
          title: "Xavfsizlik va Arxitektura",
          updated: "Ma’lumotlarni himoyalash standartlari",
          paragraphs: [
            "Har bir RIVORA tizimi HTTPS/TLS shifrlash, rollarga asoslangan kirish nazorati (RBAC) va izolyatsiyalangan API kalitlaridan foydalanadi.",
            "Admin panellar HttpOnly sessiyalar va server tomonida qat’iy ma’lumot tekshiruvi bilan himoyalangan.",
            "Korporativ mijozlar uchun alohida bulut yoki mijozning shaxsiy serveriga joylashtirish imkoniyati mavjud.",
          ],
        },
      },
    },
  },
};
