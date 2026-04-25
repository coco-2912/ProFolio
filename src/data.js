// Unsplash images — real, high-quality, relevant
export const images = {
  hero:       "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1400&q=80", // workshop / collaboration
  about:      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",  // professor portrait style
  workshop1:  "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80", // workshop room
  workshop2:  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80", // people brainstorming
  project1:   "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80", // healthcare
  project2:   "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80", // education
  project3:   "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80", // corporate/steel
  blog1:      "https://images.unsplash.com/photo-1558403194-611308249627?w=800&q=80", // design thinking
  blog2:      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80", // AI
  blog3:      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80", // innovation
  mentorship: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80", // mentoring
};

export const expertise = [
  { icon: "01", title: "Design Thinking", sub: "Human-centred frameworks for complex problems", color: "#e8673a" },
  { icon: "02", title: "Innovation Strategy", sub: "Roadmaps from ambiguity to competitive advantage", color: "#6b7fd4" },
  { icon: "03", title: "Entrepreneurship", sub: "Lean validation to Series B — 64 startups mentored", color: "#4ecdc4" },
  { icon: "04", title: "AI × Design", sub: "Generative AI integrated into empathy workflows", color: "#a78bfa" },
];

export const projects = [
  {
    num: "01",
    title: "Redesigning Rural Primary Care",
    tag: "Healthcare · National Scale",
    desc: "14-month HCD engagement across 6 Indian states, transforming the ASHA worker experience.",
    metrics: [{ n: "38%", l: "Patient reach" }, { n: "3.2M", l: "Lives touched" }],
    image: images.project1,
    year: "2023",
  },
  {
    num: "02",
    title: "DesignEd K–12 Curriculum",
    tag: "EdTech · Social Impact",
    desc: "Nationally adopted curriculum bringing design thinking into 480 public schools across Tier 2 & 3 cities.",
    metrics: [{ n: "480", l: "Schools" }, { n: "92%", l: "Satisfaction" }],
    image: images.project2,
    year: "2022",
  },
  {
    num: "03",
    title: "TATA Steel Innovation Culture",
    tag: "Corporate · Transformation",
    desc: "18-month embedded programme across 12 plants — from hierarchical inertia to prototype-first culture.",
    metrics: [{ n: "220+", l: "Leaders trained" }, { n: "₹4.8Cr", l: "Cost savings" }],
    image: images.project3,
    year: "2021",
  },
];

export const stats = [
  { n: "18+", l: "Years shaping innovation" },
  { n: "2,400+", l: "Minds trained globally" },
  { n: "64", l: "Startups mentored" },
  { n: "₹180Cr", l: "Funding unlocked" },
];

export const timeline = [
  { year: "2019–Now", role: "Professor & Head, Innovation Lab", place: "IIT Bombay" },
  { year: "2015–19", role: "Associate Professor, Design & Entrepreneurship", place: "IIIT Bangalore" },
  { year: "2011–15", role: "Visiting Fellow, d.school", place: "Stanford University" },
  { year: "2008", role: "PhD, Human-Centred Innovation", place: "NID Ahmedabad + MIT Media Lab" },
];

export const publications = [
  { type: "Book", title: "The Empathy Engine", pub: "Oxford University Press, 2023", note: "4.7 ★ Goodreads" },
  { type: "Paper", title: "Measuring Empathy Depth in Cross-Cultural UX", pub: "Int. Journal of Design, 2022", note: "Cited 214×" },
  { type: "Patent", title: "AI-Assisted Empathy Mapping Tool", pub: "IN382451 — Granted 2024", note: "" },
  { type: "Paper", title: "Decolonising Design", pub: "Design Studies, Elsevier, 2021", note: "Cited 381×" },
  { type: "Book", title: "Fail Forward", pub: "HarperCollins India, 2020", note: "" },
];

export const awards = [
  { year: "2024", title: "Top 40 Under 40 Innovation Leaders", by: "Business Today" },
  { year: "2023", title: "Best Educator Award – Design", by: "NASSCOM" },
  { year: "2022", title: "Global Innovation Fellow", by: "World Economic Forum" },
  { year: "2021", title: "MIT Innovators Under 35 – India", by: "MIT Tech Review" },
  { year: "2020", title: "Atal Innovation Mission Fellow", by: "NITI Aayog" },
];

export const blogs = [
  { title: "Why Empathy Maps Fail — And What to Do Instead", cat: "Design Thinking", date: "Mar 2025", image: images.blog1 },
  { title: "Can AI Be Empathetic? What This Means for Design", cat: "AI × Design", date: "Jan 2025", image: images.blog2 },
  { title: "The Indian Enterprise and Its Fear of the Prototype", cat: "Innovation Culture", date: "Nov 2024", image: images.blog3 },
];

export const logos = ["IIT Bombay", "Stanford", "NASSCOM", "WEF", "TCS", "Infosys", "TEDx", "IIM Ahmedabad", "HDFC Bank", "NITI Aayog"];

export const testimonials = [
  { initials: "PK", name: "Priya Kapoor", role: "Founder, Wellveda Health", outcome: "Series A · ₹22Cr", quote: "Arjun taught me that a pivot is not a failure — it's a design decision. That mindset helped us find PMF six months faster.", grad: "from-ember to-orange-400" },
  { initials: "RS", name: "Rahul Sharma", role: "VP Product, Zeta Suite", outcome: "0→1 product · 2M users", quote: "I left with a completely different relationship with ambiguity. That shift changed everything about how I build.", grad: "from-violet-500 to-blue-500" },
  { initials: "AN", name: "Aditya Nair", role: "Co-founder, Farmlytics", outcome: "YC W23 · 5 states", quote: "One conversation in his prototype review saved us three months of building the wrong thing entirely.", grad: "from-teal-400 to-cyan-500" },
];
