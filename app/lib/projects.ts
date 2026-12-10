export interface ProjectDetail {
  num: string;
  slug: string;
  title: string;
  tag: string;
  tagline: string;
  description: string;
  timeline: string;
  websiteUrl: string;
  tags: string[];
  image: string;
  overview: string[];
  highlightsTitle: string;
  highlights: string[];
  closingNote: string;
  orbitOffset: number;
  orbitRadius: number;
  fromScale: number;
  fromRotate: number;
}

export const PROJECTS_DATA: ProjectDetail[] = [
  {
    num: "01",
    slug: "ouza",
    title: "Ouza",
    tag: "DIGITAL FLAGSHIP",
    tagline: "A bold, story-driven brand flagship crafted for immediate recognition.",
    description:
      "Bespoke web architecture and refined visual storytelling engineered to turn first-time visitors into loyal customers.",
    timeline: "3 WEEK BUILD",
    websiteUrl: "https://www.ouza.in/",
    tags: ["WEB DESIGN", "BRANDING", "CUSTOM CODE"],
    image: "/projects%208/ouza.png",
    overview: [
      "Ouza needed a digital home that matched the boldness of its physical and creative presence. We designed a clean, editorial web experience that leads with clarity, crisp typography, and effortless product storytelling.",
      "Every section was engineered for speed and tactile rhythm—keeping mobile and desktop visitors engaged from the opening screen straight through to action.",
    ],
    highlightsTitle: "Project highlights",
    highlights: [
      "Custom responsive layout built for mobile & desktop conversion",
      "Cohesive visual identity, color hierarchy, and editorial pacing",
      "Fast-loading media optimization and clean SEO structure",
      "Deployed with production analytics and seamless navigation",
    ],
    closingNote:
      "Launched on schedule in a 3-week sprint with full source ownership and effortless scalability.",
    orbitOffset: 190,
    orbitRadius: 270,
    fromScale: 0.25,
    fromRotate: -18,
  },
  {
    num: "02",
    slug: "devia",
    title: "The Devia",
    tag: "COMMERCE & UI",
    tagline: "Elevated digital commerce blending luxury restraint with frictionless UX.",
    description:
      "High-converting storefront and brand experience designed to showcase craftsmanship in every product detail.",
    timeline: "4 WEEK BUILD",
    websiteUrl: "https://thedevia.com/",
    tags: ["ECOMMERCE", "UI/UX", "CONVERSION"],
    image: "/projects%208/devia.png",
    overview: [
      "For The Devia, our goal was to make online shopping feel tactile, calm, and unmistakably premium. We stripped away visual clutter so the product imagery and brand story take center stage.",
      "Streamlined collection browsing, responsive product views, and a fast checkout journey worked together to lift engagement and buyer confidence.",
    ],
    highlightsTitle: "Project highlights",
    highlights: [
      "Editorial product presentation with distraction-free browsing",
      "Mobile-first shopping flow tuned for quick discovery",
      "Custom visual system aligned with brand packaging & tone",
      "Performance-tuned assets for instant page transitions",
    ],
    closingNote:
      "Built to scale effortlessly across seasonal drops and expanding product collections.",
    orbitOffset: 310,
    orbitRadius: 290,
    fromScale: 0.28,
    fromRotate: 20,
  },
  {
    num: "03",
    slug: "for4s",
    title: "For4s",
    tag: "BRAND & WEB",
    tagline: "Sharp digital positioning for a modern, fast-moving brand.",
    description:
      "Clean, conversion-focused web presence pairing decisive typography with a streamlined customer journey.",
    timeline: "2 WEEK SPRINT",
    websiteUrl: "https://for4s.in/",
    tags: ["WEB DESIGN", "DEVELOPMENT", "STRATEGY"],
    image: "/projects%208/for4s.png",
    overview: [
      "For4s approached us for a digital presence that communicates trust and momentum in under three seconds. We crafted a crisp, structured interface that highlights core offerings without noise.",
      "Intentional spacing, clear calls to action, and responsive engineering ensure every visitor knows exactly where to go next.",
    ],
    highlightsTitle: "Project highlights",
    highlights: [
      "Focused 2-week sprint from wireframes to live launch",
      "Clear information hierarchy and high-contrast readability",
      "Responsive layout engineered across all viewports",
      "Technical SEO and fast-loading asset pipeline",
    ],
    closingNote:
      "Delivered a lean, high-impact website ready for ongoing campaigns and growth.",
    orbitOffset: 145,
    orbitRadius: 280,
    fromScale: 0.26,
    fromRotate: -16,
  },
  {
    num: "04",
    slug: "first-floor-delhi",
    title: "The First Floor Delhi",
    tag: "HOSPITALITY WEB",
    tagline: "Translating Delhi's signature hospitality atmosphere into a living digital experience.",
    description:
      "Atmospheric storytelling and effortless booking discovery built for a standout culinary & lifestyle destination.",
    timeline: "3 WEEK BUILD",
    websiteUrl: "https://www.thefirstfloordelhi.com/",
    tags: ["UI/UX", "STORYTELLING", "WEB BUILD"],
    image: "/projects%208/firstfloor.png",
    overview: [
      "A destination space lives and breathes by its mood. For The First Floor Delhi, we translated the warmth, energy, and character of the venue into a rich, inviting web experience.",
      "Visitors can explore the ambiance, menus, and reservation touchpoints effortlessly from mobile or desktop.",
    ],
    highlightsTitle: "Project highlights",
    highlights: [
      "Atmosphere-first visual direction and editorial typography",
      "Frictionless reservation and inquiry touchpoints",
      "Mobile-optimized browsing for on-the-go guests",
      "Cohesive brand presentation matching the physical venue",
    ],
    closingNote:
      "Crafted to make guests feel the room's energy before they ever step through the door.",
    orbitOffset: 45,
    orbitRadius: 275,
    fromScale: 0.24,
    fromRotate: 18,
  },
  {
    num: "05",
    slug: "palm",
    title: "Palm",
    tag: "CUSTOM CODE",
    tagline: "Fluid motion and modern frontend engineering built for standout digital presence.",
    description:
      "Custom-coded web experience combining clean layout geometry with responsive micro-interactions.",
    timeline: "3 WEEK BUILD",
    websiteUrl: "https://palm-orcin.vercel.app/",
    tags: ["NEXT.JS", "MOTION", "UI/UX"],
    image: "/projects%208/palm.png",
    overview: [
      "Palm was built from the ground up with custom frontend code—giving us complete control over layout proportions, motion timing, and responsive behavior.",
      "Every scroll transition and interactive cue feels lightweight, natural, and purposeful.",
    ],
    highlightsTitle: "Project highlights",
    highlights: [
      "Bespoke Next.js & TypeScript frontend build",
      "60fps GPU-composited transitions and hover states",
      "Clean, modular component architecture",
      "Deployed on edge infrastructure for instant loads",
    ],
    closingNote:
      "Engineered for zero template bloat and effortless future iteration.",
    orbitOffset: 235,
    orbitRadius: 285,
    fromScale: 0.26,
    fromRotate: -20,
  },
  {
    num: "06",
    slug: "ship-of-dessert",
    title: "The Kshaum / Ship of Dessert",
    tag: "DIGITAL STOREFRONT",
    tagline: "Playful, appetite-first web design crafted to make every treat irresistible.",
    description:
      "Vibrant culinary showcase and ordering experience engineered for instant craving and smooth mobile discovery.",
    timeline: "2 WEEK SPRINT",
    websiteUrl: "https://shipofdessert.vercel.app/",
    tags: ["WEB DESIGN", "BRANDING", "CUSTOM CODE"],
    image: "/projects%208/thekshaum.png",
    overview: [
      "Food and dessert brands win on sensory appeal. We designed Ship of Dessert to showcase rich visuals, playful personality, and effortless menu exploration.",
      "Built with clean custom code, the site loads rapidly and feels delightful on both mobile phones and desktops.",
    ],
    highlightsTitle: "Project highlights",
    highlights: [
      "Appetite-driven visual layout and warm color balance",
      "Fast, mobile-friendly menu & product discovery",
      "Custom-coded interactive components",
      "Deployed cleanly with crisp imagery and typography",
    ],
    closingNote:
      "Designed to turn casual visitors into immediate orders and brand fans.",
    orbitOffset: 25,
    orbitRadius: 295,
    fromScale: 0.25,
    fromRotate: 22,
  },
  {
    num: "07",
    slug: "slay-strategy",
    title: "Slay Strategy",
    tag: "AGENCY & STRATEGY",
    tagline: "Commanding digital authority for a sharp strategic consultancy.",
    description:
      "Editorial typography, structured case narratives, and clear conversion pathways built for high-trust B2B leads.",
    timeline: "3 WEEK BUILD",
    websiteUrl: "https://www.slaystrategy.com/",
    tags: ["STRATEGY", "WEB DESIGN", "CONVERSION"],
    image: "/projects%208/slay.png",
    overview: [
      "Slay Strategy needed a website that radiates clarity, conviction, and strategic depth. We built an editorial-grade platform that positions their expertise front and center.",
      "Clear service breakdowns, persuasive copy hierarchy, and direct inquiry flows make it effortless for decision-makers to reach out.",
    ],
    highlightsTitle: "Project highlights",
    highlights: [
      "Authority-driven messaging and editorial grid",
      "Clear service & capability architecture",
      "Frictionless lead capture and consultation booking",
      "Responsive performance tuned for B2B decision-makers",
    ],
    closingNote:
      "Built to convert executive attention into qualified strategy conversations.",
    orbitOffset: 165,
    orbitRadius: 270,
    fromScale: 0.25,
    fromRotate: -15,
  },
  {
    num: "08",
    slug: "annapurna-story",
    title: "Annapurna Story",
    tag: "BRAND STORYTELLING",
    tagline: "Heritage, craft, and narrative woven into an unforgettable web flagship.",
    description:
      "Warm editorial design and thoughtful pacing that honors the story behind every detail.",
    timeline: "4 WEEK BUILD",
    websiteUrl: "https://annapurnastory.com/",
    tags: ["BRANDING", "EDITORIAL", "WEB BUILD"],
    image: "/projects%208/annapurna.png",
    overview: [
      "Annapurna Story is rooted in heritage and authenticity. We crafted a digital narrative that lets photography, story, and craft breathe naturally without feeling rushed.",
      "Thoughtful typography, balanced whitespace, and smooth navigation carry visitors seamlessly through the brand's journey.",
    ],
    highlightsTitle: "Project highlights",
    highlights: [
      "Narrative-first editorial layout and visual rhythm",
      "Custom art direction honoring brand heritage",
      "Responsive storytelling across desktop & mobile",
      "Fast, reliable production build with clean SEO",
    ],
    closingNote:
      "A timeless digital flagship designed to age gracefully as the story grows.",
    orbitOffset: 285,
    orbitRadius: 285,
    fromScale: 0.26,
    fromRotate: 17,
  },
];

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return PROJECTS_DATA.find((project) => project.slug === slug);
}
