export interface ServiceDetail {
  num: string;
  slug: string;
  title: string;
  tagline: string;
  timeline: string;
  image: string;
  capabilities: string[];
  overview: string[];
  deliverablesTitle: string;
  deliverables: string[];
  closingNote: string;
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    num: "01",
    slug: "shopify-store",
    title: "Shopify Store",
    tagline: "High-converting Shopify storefronts engineered to turn browsers into loyal buyers.",
    timeline: "2–4 WEEK BUILD",
    image: "/hero.jpg",
    capabilities: [
      "Custom Storefronts,",
      "Theme Customization,",
      "App Integrations,",
      "Checkout Optimization",
    ],
    overview: [
      "Your Shopify store shouldn't look like every other template in your category. We design and build bespoke Shopify experiences that elevate your brand story while keeping product discovery and checkout effortless.",
      "From custom Liquid sections and mobile-first product pages to smart upsells and speed optimization, every detail is crafted to lift average order value and conversion rate.",
    ],
    deliverablesTitle: "What's included in Shopify Store",
    deliverables: [
      "Custom Shopify theme design & responsive Liquid development",
      "Conversion-focused product, collection & cart drawer UX",
      "Essential app setup, subscriptions, reviews & payment flows",
      "Speed optimization, mobile polish & launch QA",
    ],
    closingNote:
      "Handed over with clean, modular theme sections so your team can update banners, drops, and collections without touching code.",
  },
  {
    num: "02",
    slug: "wordpress-websites",
    title: "WordPress Websites",
    tagline: "Fast, flexible WordPress sites built for effortless publishing and growth.",
    timeline: "2–4 WEEK BUILD",
    image: "/herobg.jpg",
    capabilities: [
      "Custom Themes,",
      "CMS Architecture,",
      "SEO Foundations,",
      "Speed & Security",
    ],
    overview: [
      "WordPress powers a huge share of the web—but bloated templates slow sites down and make editing painful. We build clean, custom WordPress websites that feel snappy to visitors and intuitive for your content team.",
      "Whether you're launching a corporate flagship, service business site, or content-rich publication, we structure custom post types and reusable blocks tailored to your exact workflow.",
    ],
    deliverablesTitle: "What's included in WordPress Websites",
    deliverables: [
      "Bespoke WordPress theme & reusable block architecture",
      "Clean CMS setup for blogs, case studies & landing pages",
      "On-page technical SEO, schema & fast caching setup",
      "Security hardening, backups & responsive device testing",
    ],
    closingNote:
      "You get full admin control with a clutter-free backend your marketing team can manage in minutes.",
  },
  {
    num: "03",
    slug: "custom-code-website",
    title: "Custom Code Website",
    tagline: "Bespoke Next.js, motion, and 3D websites built from scratch with zero limits.",
    timeline: "3–6 WEEK BUILD",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    capabilities: [
      "Next.js & React,",
      "Scroll Choreography,",
      "Interactive 3D,",
      "60fps Performance",
    ],
    overview: [
      "When templates can't express your ambition, custom code removes every ceiling. We engineer bespoke digital flagships using Next.js, TypeScript, Tailwind CSS, and WebGL/motion choreography.",
      "Every scroll transition, micro-interaction, and responsive layout is purpose-built around your story—delivering instant page loads, crisp typography, and unforgettable craft.",
    ],
    deliverablesTitle: "What's included in Custom Code Website",
    deliverables: [
      "Custom Next.js & TypeScript frontend architecture",
      "GPU-composited scroll animations & interactive 3D elements",
      "Optional headless CMS & custom API/form integrations",
      "Core Web Vitals tuning, SEO metadata & production deployment",
    ],
    closingNote:
      "Delivered with clean, well-structured source code and 100% ownership.",
  },
  {
    num: "04",
    slug: "ui-ux",
    title: "UI/UX",
    tagline: "Interfaces that feel effortless, obvious, and deeply human.",
    timeline: "2–3 WEEK SPRINT",
    image: "/hero.jpg",
    capabilities: [
      "User Flows,",
      "Wireframing & Prototyping,",
      "Interface Design,",
      "Design Systems",
    ],
    overview: [
      "Great UI/UX removes friction before a user ever notices it. We map user journeys with surgical clarity so every click, scroll, and form interaction feels natural and unhurried.",
      "Our UI/UX engagements pair interactive Figma prototypes with scalable component libraries, ensuring your website or web app looks cohesive and stays accessible across every screen size.",
    ],
    deliverablesTitle: "What's included in UI/UX",
    deliverables: [
      "Information architecture & conversion-focused user flows",
      "Interactive Figma prototypes for web & mobile",
      "Accessible, responsive UI screens across breakpoints",
      "Tokenized design system ready for engineering handoff",
    ],
    closingNote:
      "Designed alongside real engineering constraints so nothing gets lost between Figma and production.",
  },
  {
    num: "05",
    slug: "branding",
    title: "Branding",
    tagline: "Identities built to stick in memory from the first second.",
    timeline: "2–4 WEEK SPRINT",
    image: "/herobg.jpg",
    capabilities: [
      "Brand Strategy,",
      "Visual Identity,",
      "Logo Systems,",
      "Art Direction",
    ],
    overview: [
      "A great brand doesn't need to shout—it makes people recognize you instantly even before they read a single headline. We craft cohesive visual worlds where typography, color, motion language, and voice all pull in the same direction.",
      "From foundational positioning and logo marks to full art direction guidelines, we equip your team with a flexible identity system that scales effortlessly across web, product, and campaigns.",
    ],
    deliverablesTitle: "What's included in Branding",
    deliverables: [
      "Brand positioning, tone of voice & narrative pillars",
      "Primary & responsive logo marks with clear usage rules",
      "Custom typography pairing & eye-comfortable color architecture",
      "Art direction moodboards, social & launch templates",
    ],
    closingNote:
      "Every asset is delivered cleanly in Figma and vector formats so your team can ship on day one without guesswork.",
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
