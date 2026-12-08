export const TECHWARE_URL = "https://techware-zeta.vercel.app/";
export const SEED_AI_ACADEMY_URL = "http://seedaife.vercel.app/";
export const WEDDING_WEBSITE_URL = "https://mosope-rho.vercel.app/";
export const CONTACT_EMAIL = "omnitech971@gmail.com";
export const WHATSAPP_URL = "https://wa.me/2349069115484";
export const SOCIAL_LINKS: { label: string; url: string }[] = [];
export const TESTIMONIALS: {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar?: string;
  rating?: number;
}[] = [];
export const NAVIGATION_LINKS: [string, string][] = [
  ["What We Do", "#services"],
  ["Solution", "#solution"],
  ["Products", "#products"],
  ["About", "#about"],
];

export const site = {
  name: "OmniTech",
  tagline: "Technology for every industry.",
  email: CONTACT_EMAIL,
  whatsapp: WHATSAPP_URL,
  products: {
    techware: TECHWARE_URL,
    seed: SEED_AI_ACADEMY_URL,
    wedding: WEDDING_WEBSITE_URL,
  },
  services: [
    "Industry Product",
    "E-commerce Website",
    "Personal Website",
    "Wedding or Event Website",
    "Custom Product Development",
    "Something else",
  ],
  industries: [
    "EduTech",
    "FinTech",
    "AgriTech",
    "HealthTech",
    "E-commerce",
    "Wedding & Event Sites",
    "Personal Websites",
  ],
  testimonials: TESTIMONIALS,
  socialLinks: SOCIAL_LINKS,
};

export const serviceCards = [
  {
    icon: "✳",
    title: "Industry products",
    detail:
      "Purpose-built digital products for EduTech, FinTech, AgriTech, HealthTech and more.",
    service: "Industry Product",
  },
  {
    icon: "↗",
    title: "E-commerce websites",
    detail:
      "Thoughtful storefronts that make it easier for your customers to find and buy.",
    service: "E-commerce Website",
  },
  {
    icon: "⌘",
    title: "Personal websites",
    detail: "A polished home for your work, ideas and personal brand.",
    service: "Personal Website",
  },
  {
    icon: "◇",
    title: "Wedding & event sites",
    detail:
      "Beautiful event websites with convenient QR code guest check-in or login.",
    service: "Wedding or Event Website",
  },
  {
    icon: "⌁",
    title: "Custom development",
    detail:
      "Have a different idea? We will shape the right digital product around it.",
    service: "Custom Product Development",
  },
  {
    icon: "＋",
    title: "Built around you",
    detail: "A practical first step for the product you have in mind.",
    service: "Something else",
  },
];

export const solution = [
  ["01", "Start lean", "Focus on the features that matter first."],
  [
    "02",
    "Reuse what works",
    "Build on proven building blocks and cross-industry experience.",
  ],
  [
    "03",
    "Right-sized for you",
    "Choose the tools, scope and team that fit your stage and budget.",
  ],
  [
    "04",
    "Clear scope, staged delivery",
    "Know what you get and when, then grow step by step.",
  ],
  ["05", "Built to scale", "What we build today can grow with your business."],
];

export const process = ["Discover", "Design", "Build", "Launch", "Grow"];
