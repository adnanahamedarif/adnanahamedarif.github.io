
import type { Skill, Project } from '../types';

export const skillsData: Skill[] = [
  // Programming Languages
  {
    name: 'C',
    category: 'Language',
    level: 75,
    color: '#A8B9CC',
    description: 'Programming fundamentals and problem solving.',
  },
  {
    name: 'C++',
    category: 'Language',
    level: 80,
    color: '#00599C',
    description: 'Object-oriented programming and algorithms.',
  },
  {
    name: 'Java',
    category: 'Language',
    level: 70,
    color: '#ED8B00',
    description: 'Object-oriented programming and application development.',
  },
  {
    name: 'Python',
    category: 'Language',
    level: 75,
    color: '#3776AB',
    description: 'Programming, scripting and problem solving.',
  },
  {
    name: 'JavaScript',
    category: 'Language',
    level: 85,
    color: '#F7DF1E',
    description: 'Interactive web applications and modern JavaScript.',
  },
  {
    name: 'TypeScript',
    category: 'Language',
    level: 80,
    color: '#3178C6',
    description: 'Type-safe application development.',
  },

  // Frontend Development
  {
    name: 'HTML5',
    category: 'Frontend',
    level: 90,
    color: '#E34F26',
    description: 'Semantic and accessible web structure.',
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    level: 85,
    color: '#1572B6',
    description: 'Responsive layouts and modern styling.',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    level: 90,
    color: '#06B6D4',
    description: 'Utility-first responsive UI development.',
  },
  {
    name: 'React.js',
    category: 'Frontend',
    level: 85,
    color: '#61DAFB',
    description: 'Component-based interactive interfaces.',
  },
  {
    name: 'Next.js',
    category: 'Frontend',
    level: 85,
    color: '#000000',
    description: 'Full-stack React applications and App Router.',
  },

  // Backend Development
  {
    name: 'Node.js',
    category: 'Backend',
    level: 80,
    color: '#339933',
    description: 'Server-side JavaScript development.',
  },
  {
    name: 'Express.js',
    category: 'Backend',
    level: 80,
    color: '#777777',
    description: 'REST APIs and backend development.',
  },
  {
    name: 'REST APIs',
    category: 'Backend',
    level: 85,
    color: '#8B5CF6',
    description: 'API development and integration.',
  },

  // Authentication
  {
    name: 'Better Auth',
    category: 'Authentication',
    level: 80,
    color: '#6366F1',
    description: 'Authentication and session management.',
  },
  {
    name: 'Google OAuth',
    category: 'Authentication',
    level: 75,
    color: '#4285F4',
    description: 'Google-based authentication integration.',
  },

  // Database & Tools
  {
    name: 'MongoDB',
    category: 'Database & Tools',
    level: 80,
    color: '#47A248',
    description: 'NoSQL database and data management.',
  },
  {
    name: 'Git',
    category: 'Database & Tools',
    level: 80,
    color: '#F05032',
    description: 'Version control and source code management.',
  },
  {
    name: 'GitHub',
    category: 'Database & Tools',
    level: 85,
    color: '#181717',
    description: 'Code hosting and project collaboration.',
  },

  // Core Skills
  {
    name: 'OOP',
    category: 'Core Skills',
    level: 85,
    color: '#8B5CF6',
    description: 'Object-oriented programming principles.',
  },
  {
    name: 'Data Structures & Algorithms',
    category: 'Core Skills',
    level: 75,
    color: '#F59E0B',
    description: 'Algorithm design and data structure fundamentals.',
  },
  {
    name: 'Problem Solving',
    category: 'Core Skills',
    level: 80,
    color: '#10B981',
    description: 'Analytical thinking and logical problem solving.',
  },
];


export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];


export const projectsData: Project[] = [
  {
    id: 'p1',
    title: 'StudioSpace',
    description:
      'A creative studio booking platform for photography, filmmaking, podcasting and music production. Includes studio discovery, booking requests, personal booking management and a host dashboard.',
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Better Auth',
      'JWT',
    ],
    imageUrl: 'assets/p1.png',
    projectUrl: 'https://studio-space-beige.vercel.app',
    githubUrl: 'https://github.com/adnanahamedarif/Studio-Space',
    role: 'Full Stack Developer',
  },
  {
    id: 'p2',
    title: 'Bazar-Dor',
    description:
      'A web application to display market price information through a user-friendly interface with API integration.',
    tags: [
      'Next.js',
      'TypeScript',
      'API Integration',
      'Better Auth',
    ],
    imageUrl: 'assets/p2.png',
    projectUrl: 'https://adnan-bazar-dor.vercel.app/',
    githubUrl: 'https://github.com/adnanahamedarif/Bazar-Dor',
    role: 'Full Stack Developer',
  },
  {
    id: 'p3',
    title: 'Bangla News 24',
    description:
      'A Bengali news portal featuring latest news, category-based articles, full article details, authentication and profile management.',
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'daisyUI',
      'Better Auth',
    ],
    imageUrl: 'assets/p3.png',
    projectUrl: 'https://adnan-bangla-news-24.vercel.app/',
    githubUrl: 'https://github.com/adnanahamedarif/Bangla-news-24',
    role: 'Full Stack Developer',
  },
  {
    id: 'p4',
    title: 'ASAS Construction & Consultancy',
    description:
      'A responsive company website and admin dashboard for managing construction projects, services, gallery photos, team members and customer inquiries.',
    tags: [
      'HTML5',
      'Tailwind CSS',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Multer',
    ],
    imageUrl: 'assets/p4.png',
    projectUrl: '#',
    githubUrl: 'https://github.com/adnanahamedarif/asas-construction',
    role: 'Full Stack Developer',
  },
  {
    id: 'p5',
    title: 'FitLog – Workout Library',
    description:
      'A responsive workout library application where users can explore workouts, view exercise details, create personalized workout plans and save favorite exercises.',
    tags: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'React Context API',
      'React Hot Toast',
    ],
    imageUrl: 'assets/p5.png',
    projectUrl: 'https://fit-log-adnan.vercel.app/',
    githubUrl: 'https://github.com/adnanahamedarif/FitLog',
    role: 'Frontend Developer',
  },
  {
  id: 'p6',
  title: 'Agantuk – Charity Organization Website',
  description:
    'A charity organization website designed to showcase social initiatives, community activities, volunteer engagement and humanitarian projects. The platform helps visitors explore the organization’s mission, activities and contribution opportunities.',
  tags: [
    'HTML5',
    'Tailwind CSS',
    'JavaScript',
    'Google Sheets',
    'Netlify',
  ],
  imageUrl: 'assets/p6.png',
  projectUrl: 'https://agantukbd.netlify.app/',
  role: 'Frontend Developer',
},
{
  id: 'p7',
  title: 'Agantuk Fund Manager',
  description:
    'A web-based fund management application developed to organize and track organizational donations, member contributions and expenses. It helps maintain financial records and provides a centralized interface for monitoring fund activities.',
  tags: [
    'HTML5',
    'Tailwind CSS',
    'JavaScript',
    'Google Sheets',
    'Google Apps Script',
    'Netlify',
  ],
  imageUrl: 'assets/p7.png',
  projectUrl: 'https://agantukfundmanager.netlify.app/',
  role: 'Full-Stack Developer',
},
];
