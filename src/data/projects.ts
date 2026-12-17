export type ProjectCategory = "Full stack" | "Frontend";
export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  technologies: string[];
  highlights: string[];
  image: string;
  github: string;
  demo: string;
  accent: string;
  monogram: string;
};

// Existing projects from the original portfolio. Replace entries here as you update your work.
export const projects: Project[] = [
  {
    id: "netflix",
    title: "Netflix Clone",
    category: "Full stack",
    tagline: "A streaming platform experience.",
    description:
      "A streaming interface with account management, video previews, subscription plans and payment integration.",
    technologies: ["Next.js", "React", "TypeScript", "Firebase", "Stripe"],
    highlights: [
      "Authentication and account management",
      "Video previews and API integration",
      "Subscription and payment flows",
    ],
    image: "/assets/Screenshot 2026-02-21 174142.png",
    github: "https://github.com/Just-0ne-Guy/NetflixClone",
    demo: "https://netflix-clone-eight-pi-48.vercel.app/",
    accent: "#f04455",
    monogram: "N",
  },
  {
    id: "x-clone",
    title: "X Clone",
    category: "Full stack",
    tagline: "A connected social experience.",
    description:
      "A social media application with posting, likes, comments, notifications, following and customizable profiles.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Clerk",
      "Prisma",
      "Supabase",
    ],
    highlights: [
      "User authentication and profiles",
      "Posts, likes and comments",
      "Following and notifications",
    ],
    image: "/assets/Screenshot 2026-02-21 174047.png",
    github: "https://github.com/Just-0ne-Guy/X-Clone",
    demo: "https://x-clone-git-main-chris-projects-7a51160a.vercel.app/",
    accent: "#9bb9e6",
    monogram: "X",
  },
  {
    id: "flixly",
    title: "Flixly",
    category: "Frontend",
    tagline: "Discover your next favorite film.",
    description:
      "A movie discovery website that connects a search API to detailed movie information through individual movie IDs.",
    technologies: ["React", "JavaScript", "CSS", "REST API"],
    highlights: [
      "Movie search and results",
      "Detailed movie information",
      "Integration with movie APIs",
    ],
    image: "/assets/Screenshot 2026-02-21 173928.png",
    github: "https://github.com/Just-0ne-Guy/Final-React-Project",
    demo: "https://final-react-project-git-main-chris-projects-7a51160a.vercel.app/",
    accent: "#a78bfa",
    monogram: "F",
  },
  {
    id: "skinstric",
    title: "Skinstric",
    category: "Frontend",
    tagline: "Where artificial intelligence meets skincare.",
    description:
      "An interactive skincare platform designed around a personalized AI-powered analysis experience. Features a minimalist interface, interactive onboarding, and a modern user experience.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Interactive multi-step onboarding",
      "Minimalist responsive interface",
      "AI-powered skincare analysis experience",
      "Custom UI components and transitions",
    ],
    image: "/assets/skinstric.png",
    github: "https://github.com/Just-0ne-Guy/skinstric",
    demo: "https://skinstric-sand.vercel.app/",
    accent: "#e2e8f0",
    monogram: "S",
  },
];
