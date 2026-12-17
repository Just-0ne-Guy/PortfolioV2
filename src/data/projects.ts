export type ProjectCategory = 'Full stack' | 'Frontend';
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
    id: 'netflix', title: 'Netflix Clone', category: 'Full stack', tagline: 'A streaming platform experience.',
    description: 'A streaming interface with account management, video previews, subscription plans and payment integration.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Firebase', 'Stripe'],
    highlights: ['Authentication and account management', 'Video previews and API integration', 'Subscription and payment flows'],
    image: '/assets/Screenshot 2026-02-21 174142.png',
    github: 'https://github.com/Just-0ne-Guy/NetflixClone', demo: 'https://netflix-clone-git-main-chris-projects-7a51160a.vercel.app/', accent: '#f04455', monogram: 'N',
  },
  {
    id: 'x-clone', title: 'X Clone', category: 'Full stack', tagline: 'A connected social experience.',
    description: 'A social media application with posting, likes, comments, notifications, following and customizable profiles.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Clerk', 'Prisma', 'Supabase'],
    highlights: ['User authentication and profiles', 'Posts, likes and comments', 'Following and notifications'],
    image: '/assets/Screenshot 2026-02-21 174047.png',
    github: 'https://github.com/Just-0ne-Guy/X-Clone', demo: 'https://x-clone-git-main-chris-projects-7a51160a.vercel.app/', accent: '#9bb9e6', monogram: 'X',
  },
  {
    id: 'flixly', title: 'Flixly', category: 'Frontend', tagline: 'Discover your next favorite film.',
    description: 'A movie discovery website that connects a search API to detailed movie information through individual movie IDs.',
    technologies: ['React', 'JavaScript', 'CSS', 'REST API'],
    highlights: ['Movie search and results', 'Detailed movie information', 'Integration with movie APIs'],
    image: '/assets/Screenshot 2026-02-21 173928.png',
    github: 'https://github.com/Just-0ne-Guy/Final-React-Project', demo: 'https://final-react-project-git-main-chris-projects-7a51160a.vercel.app/', accent: '#a78bfa', monogram: 'F.',
  },
  {
    id: 'library', title: 'Library', category: 'Frontend', tagline: 'A modern online bookstore.',
    description: 'A responsive bookstore interface presenting book listings, prices, ratings and sale indicators.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
    highlights: ['Responsive storefront layout', 'Book listing and pricing UI', 'Ratings and sale indicators'],
    image: '/assets/library.png',
    github: 'https://github.com/Just-0ne-Guy/Library-React-Project', demo: 'https://library-react-project-git-main-chris-projects-7a51160a.vercel.app/', accent: '#eab879', monogram: 'L.',
  },
];
