/**
 * Single source of truth for all portfolio content, extracted from
 * updated_SnehaJha-Resume.pdf.
 *
 * ⚠️ Fields marked `TODO` are NOT in the resume text — the PDF only had link
 * labels ("[Website]", "[GitHub]"), not the URLs behind them. Fill them in
 * before shipping; do not guess them.
 */

export type Profile = {
  name: string;
  role: string;
  location: string;
  email: string;
  /** Deliberately excluded from the public site — see docs. */
  phone: string;
  links: { label: string; url: string }[];
};

export const profile: Profile = {
  name: "Sneha Jha",
  role: "Full Stack Developer",
  location: "New Delhi, India",
  email: "snehajha1230@gmail.com",
  phone: "9988809939",
  links: [
    { label: "GitHub", url: "" }, // TODO
    { label: "LinkedIn", url: "" }, // TODO
    { label: "LeetCode", url: "" }, // TODO
  ],
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Full Stack Developer Intern",
    company: "108.systems",
    location: "New Delhi (Remote)",
    start: "Jun 2026",
    end: "Present",
    points: [
      "Built full-stack features across Next.js, React, Node.js, Express, TypeScript and MongoDB in a scalable monorepo.",
      "Designed and integrated secure REST APIs with authentication, authorization and efficient database operations.",
      "Added real-time functionality with Socket.IO for live communication and event-driven updates.",
      "Shipped the Inbox/Messaging module end to end — responsive UI, API integration, state management and production debugging.",
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  /** 16:9 screenshot — must be a real screenshot, never AI-generated. */
  thumbnail: string;
};

export const projects: Project[] = [
  {
    slug: "elaria",
    title: "ELARIA",
    tagline: "A calm digital ecosystem for mental wellness",
    description:
      "A full-stack mental wellness platform bringing private journaling, mood tracking, self-care tools, peer support, emergency contacts and AI companionship into one space. Includes peer helper discovery, real-time chat and notifications, SOS contacts and reflection tools — built so people can express themselves privately and reach support when they need it.",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "OAuth",
      "Socket.IO",
      "PWA",
    ],
    liveUrl: "", // TODO
    repoUrl: "", // TODO
    thumbnail: "", // TODO: /images/projects/elaria.webp
  },
  {
    slug: "hushh-tech",
    title: "Hushh Tech",
    tagline: "30+ merged PRs into a production open-source codebase",
    description:
      "Open-source contributor to Hushh Tech's production website — 30+ merged pull requests covering UI/UX enhancements, accessibility improvements, responsive design fixes and frontend revamps, collaborating through GitHub-based open-source workflows.",
    stack: ["React", "Next.js", "Tailwind CSS", "Semantic HTML"],
    liveUrl: "", // TODO
    repoUrl: "", // TODO
    thumbnail: "", // TODO
  },
  {
    slug: "research-scholar-monitoring",
    title: "Research Scholar Monitoring System",
    tagline: "Predicting research delays before they become bottlenecks",
    description:
      "A full-stack system for institutions to track scholar attendance, milestones, supervisor reviews, progress reports and thesis completion through admin and scholar dashboards. Layers ML-based delay prediction with explainable insights on top, so admins can intervene early instead of discovering problems late.",
    stack: ["Full Stack", "ML Classification", "Dashboards"],
    liveUrl: "", // TODO
    repoUrl: "", // TODO
    thumbnail: "", // TODO
  },
  {
    slug: "linkedin-scam-detonator",
    title: "LinkedIn Scam Detonator",
    tagline: "Catching fake recruiters before they catch you",
    description:
      "A scam detection platform that analyses LinkedIn profiles, suspicious URLs and shared chat history to score scam likelihood. Profile analysis runs on Playwright scraping plus ML classification over verification status, profile completeness, connection count and workplace authenticity, with OpenRouter for scam-intent text analysis and VirusTotal for malicious URL detection.",
    stack: ["Playwright", "ML Classification", "OpenRouter API", "VirusTotal API"],
    liveUrl: "",
    repoUrl: "", // TODO
    thumbnail: "", // TODO
  },
];

export type SkillGroup = { category: string; items: string[] };

/** Groups mirror the resume exactly — they map cleanly onto the blackboard. */
export const skills: SkillGroup[] = [
  { category: "Languages", items: ["C", "C++", "Python", "Java", "TypeScript"] },
  {
    category: "Fundamentals",
    items: ["Data Structures", "Algorithms", "OOPS"],
  },
  {
    category: "Web Development",
    items: [
      "Next.js",
      "React.js",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    category: "Backend & Databases",
    items: ["Node.js", "Express.js", "FastAPI", "MongoDB", "MySQL"],
  },
  {
    category: "AI / ML",
    items: [
      "Scikit-learn",
      "Pandas",
      "ML Classification",
      "LLM API Integration",
    ],
  },
  { category: "Tools", items: ["Docker", "Git", "GitHub", "VS Code", "Postman"] },
];

export const softSkills = [
  "Communication",
  "Problem Solving",
  "Discipline",
  "Collaboration",
  "Leadership",
];

export type Education = {
  qualification: string;
  institution: string;
  location: string;
  period: string;
  score: string;
};

export const education: Education[] = [
  {
    qualification: "B.Tech, Computer Science and Technology",
    institution: "Maharaja Agrasen Institute of Technology",
    location: "New Delhi",
    period: "2024 – 2028",
    score: "CGPA 8.68",
  },
  {
    qualification: "Class XII (CBSE)",
    institution: "Kendriya Vidyalaya",
    location: "New Delhi",
    period: "2023",
    score: "84.33%",
  },
  {
    qualification: "Class X (CBSE)",
    institution: "Kendriya Vidyalaya",
    location: "New Delhi",
    period: "2021",
    score: "94.33%",
  },
];

export type Achievement = { title: string; detail: string };

export const achievements: Achievement[] = [
  {
    title: "CodeClash 2.0 Finalist",
    detail: "at Google — top 20 of 2000+ registrations",
  },
  {
    title: "Elite Hack 1.0 Finalist",
    detail: "Best Presentation Winner — top 10 of 7500+ registrations",
  },
  { title: "Code1 Finalist", detail: "top 10 of 1300+ registrations" },
  { title: "BuildX India Finalist", detail: "top 20 of 1000+ registrations" },
  { title: "Cipher Quest 2025 Winner", detail: "at NSUT" },
  { title: "500+ DSA problems solved", detail: "across LeetCode and TUF+" },
];

/** Headline numbers for the About stat row. */
export const stats = [
  { label: "Based in", value: "New Delhi" },
  { label: "Focus", value: "Full Stack" },
  { label: "DSA solved", value: "500+" },
];
