export interface BlogArticle {
  slug: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageClassName?: string;
  paragraphs: string[];
  subheading: string;
  closingParagraphs: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "brand-converting",
    date: "12 JAN 2025",
    readTime: "4 MIN READ",
    title:
      "WHY PEOPLE LEAVE YOUR SITE IN 3 SECONDS (AND HOW TO MAKE THEM STAY)",
    excerpt:
      "Your visitors aren't looking for more features—they're looking for a feeling. When a page speaks with clarity and soul, everything clicks...",
    image: "/hero.jpg",
    imageClassName: "object-center",
    paragraphs: [
      "Most brands don't have a visibility problem. They have a clarity problem. When a potential client lands on your page, their brain makes a quiet decision in less than three seconds: does this feel like the future I want, or just another template shouting for attention?",
      "We see teams pour months into ad campaigns and feature checklists only to send visitors to a homepage that feels hesitant, cluttered, or indistinguishable from five competitors down the street. Attention is fragile—if your first screen doesn't spark recognition, no amount of clever copy below the fold will rescue it.",
    ],
    subheading: "Lead with conviction, not clutter",
    closingParagraphs: [
      "Every element above the fold should earn its air. Strong typography, intentional pacing, and an unmistakable point of view tell your visitor they're in capable hands before they ever read a bullet point.",
      "When design removes friction and amplifies emotion at the exact same moment, conversion stops feeling like a trick—and starts feeling inevitable.",
    ],
  },
  {
    slug: "designing-slower",
    date: "28 JAN 2025",
    readTime: "5 MIN READ",
    title: "THE QUIET POWER OF SLOWING DOWN TO MAKE SOMETHING REAL",
    excerpt:
      "Everyone is racing to ship faster. But the work people remember five years later was never rushed—it was cared for in every micro-detail...",
    image: "/herobg.jpg",
    imageClassName: "object-center",
    paragraphs: [
      "There is enormous pressure in the creative industry to move fast. Clients want quick turnarounds. Agencies compete on speed. Junior designers are praised for output volume. And yet, the work that lasts—the work that genuinely moves businesses forward—almost always comes from slowing down.",
      "This isn't a romanticized argument for endless deliberation. It's a practical observation about what happens when you give an idea room to breathe before locking it into pixels and production code.",
    ],
    subheading: "Where unforgettable craft actually lives",
    closingParagraphs: [
      "When you slow down just enough to question the first obvious layout, you discover the transition that makes a scroll feel weightless, or the single sentence that says what three paragraphs couldn't.",
      "Speed ships deliverables. Care builds icons—and the brands that last know the difference.",
    ],
  },
  {
    slug: "motion-like-breathing",
    date: "10 FEB 2025",
    readTime: "4 MIN READ",
    title: "WHEN MOTION FEELS LIKE BREATHING, NOT A GIMMICK",
    excerpt:
      "Great animation doesn't shout 'look at me.' It guides your eye, softens the edges, and turns a cold screen into a living conversation...",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    imageClassName: "object-center",
    paragraphs: [
      "Bad motion is loud. It bounces when nothing asked it to bounce, delays your click by half a second, and makes you painfully aware that someone just discovered a new animation library.",
      "Great motion is invisible until you take it away. It gives weight to typography, softens abrupt state changes, and makes scrolling through a digital story feel like turning heavy, well-printed pages.",
    ],
    subheading: "Choreography over decoration",
    closingParagraphs: [
      "At DesignnCode, every easing curve is tuned against real human rhythm—how fast your eye settles, when curiosity peaks, and how calm a layout feels once it lands.",
      "When motion respects attention instead of hijacking it, the whole brand suddenly feels alive.",
    ],
  },
  {
    slug: "typography-that-speaks",
    date: "24 FEB 2025",
    readTime: "3 MIN READ",
    title: "TYPOGRAPHY IS VOICE: WHY SCALE CHANGES EVERYTHING",
    excerpt:
      "Before a single sentence is read, weight, rhythm, and whitespace already told your visitor whether they belong here...",
    image: "/herobg.jpg",
    imageClassName: "object-bottom brightness-95",
    paragraphs: [
      "Before a visitor decodes a single word on your website, they feel the silhouette of your type. Tight tracking signals urgency; generous leading feels composed; bold scale announces that you aren't asking for permission to be in the room.",
      "Too many digital products treat typography as a late-stage styling pass instead of the structural backbone of the entire experience.",
    ],
    subheading: "Let contrast do the heavy lifting",
    closingParagraphs: [
      "Pair an unapologetic display voice with quiet, breathable body copy and suddenly you don't need boxes, borders, or badges to tell people what matters.",
      "Type is the cheapest, sharpest emotional instrument on the web—if you're brave enough to let it take the stage.",
    ],
  },
  {
    slug: "beyond-templates",
    date: "08 MAR 2025",
    readTime: "5 MIN READ",
    title: "WHY BRAVE BRANDS NEVER LOOK LIKE THEIR COMPETITORS",
    excerpt:
      "Safety feels comfortable in a deck, but forgettable in the wild. Here is how conviction turns an interface into a signature...",
    image: "/hero.jpg",
    imageClassName: "object-top contrast-105",
    paragraphs: [
      "Open ten SaaS or studio websites side by side and you'll notice an eerie sameness: the same gradient blobs, the same three-column feature grid, the same polite stock photography.",
      "Blending in feels safe during an internal review because nobody can point at anything risky. Out in the market, though, invisible is the single most expensive thing a brand can be.",
    ],
    subheading: "Taste is a competitive moat",
    closingParagraphs: [
      "The founders who win don't ask how to look credible by copying the category leader—they ask what only their story can look and feel like.",
      "When your website carries a distinct pulse, the right clients recognize you in an instant.",
    ],
  },
  {
    slug: "craft-over-noise",
    date: "21 MAR 2025",
    readTime: "4 MIN READ",
    title: "BUILDING DIGITAL FLAGSHIPS THAT EARN TRUST ON SIGHT",
    excerpt:
      "Speed, restraint, and emotional pacing—the quiet architecture behind websites that convert without ever begging for attention...",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    imageClassName: "object-bottom",
    paragraphs: [
      "Trust on the internet is won in milliseconds and lost just as fast. A lagging scroll, a jarring layout shift, or a generic headline whispers that the details weren't watched closely.",
      "By contrast, a flagship that loads cleanly, responds smoothly to every gesture, and speaks with human warmth communicates competence before a sales call is ever booked.",
    ],
    subheading: "Craft is the strategy",
    closingParagraphs: [
      "We build every site as a lasting flagship rather than a disposable campaign—combining editorial clarity, custom WebGL & motion craft, and rock-solid engineering.",
      "Because when people feel the care behind your work, they naturally trust the team who built it.",
    ],
  },
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((post) => post.slug === slug);
}
