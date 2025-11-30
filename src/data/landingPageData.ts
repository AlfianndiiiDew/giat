export const WHATSAPP_URL = "https://wa.me/6281234567890?text=Hello%20Giat%20Team,%20I%20want%20to%20get%20in%20touch.";

export const navLinks = [
  { href: "#", label: "Home" },
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it Works" },              
];

export const heroData = {
  badge: { icon: "Sparkles", text: "AI Agent for Marketing Automation" },
  title: "AI Agent for Weekly Content Automation",
  description: "Let an AI Agent learn your brand voice, manage your knowledge base, and write your weekly social media content automatically.",
  primaryButton: { text: "Start with your brand", icon: "ArrowRight" },
  secondaryButton: { text: "Get in Touch", icon: "MessageCircle", href: WHATSAPP_URL },
};

export const featuresData = {
  title: "More than just a generator",
  description: "Most AI tools just spit out text. Giat builds a knowledge base about your brand and proactively manages your schedule.",
  features: [
    {
      icon: "BrainCircuit",
      title: "Brand Memory",
      description: "It learns your tone, products, and policies. You don't need to re-prompt it every time.",
      color: "pink",
    },
    {
      icon: "CalendarClock",
      title: "Weekly Automation",
      description: "One click generates a full week of content: Reels scripts, captions, and visual ideas.",
      color: "violet",
    },
    {
      icon: "Share2",
      title: "Campaign Aware",
      description: "Launch products with a coherent narrative arc across multiple days, not just random posts.",
      color: "blue",
    },
  ],
};

export const howItWorksData = {
  title: "How it works",
  steps: [
    {
      number: 1,
      title: "Setup Brand",
      description: "Input your website, category, and paste some example captions. AI analyzes your voice.",
    },
    {
      number: 2,
      title: "Add Knowledge",
      description: "Add FAQs, product lists, or notes. The agent stores this to ensure accuracy.",
    },
    {
      number: 3,
      title: "Auto-Generate",
      description: "Click \"Generate Weekly Pack\" and get 5-7 days of content in seconds.",
    },
  ],
};

export const pricingData = {
  title: "Simple Pricing",
  plans: [
    {
      name: "Starter",
      price: "$0",
      period: "/mo",
      features: [
        "1 Brand Identity",
        "3 Weekly Posts",
        "Basic Analysis",
      ],
      buttonText: "Get Started",
      buttonType: "secondary",
    },
    {
      name: "Pro Agent",
      price: "$29",
      period: "/mo",
      features: [
        "3 Brand Identities",
        "Unlimited Posts",
        "Campaign Builder",
        "Knowledge Base",
      ],
      buttonText: "Start Free Trial",
      buttonType: "primary",
      popular: true,
    },
    {
      name: "Agency",
      price: "$99",
      period: "/mo",
      features: [
        "10 Brands",
        "Team Collaboration",
        "API Access",
      ],
      buttonText: "Contact Sales",
      buttonType: "link",
      href: WHATSAPP_URL,
    },
  ],
};

export const footerData = {
  brand: "Giat AI",
  links: [
    { href: "#", label: "Privacy" },
    { href: "#", label: "Terms" },
    { href: "#", label: "Twitter" },
  ],
};
