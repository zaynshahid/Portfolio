export const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  name: 'Zain Shahid',
  headline: "Hi, I'm Zain Shahid.",
  subheadline:
    'Full Stack Web Developer — React, Node.js, Express, MongoDB, and MySQL.',
  intro:
    'Computer Science graduate in Lahore, Pakistan. I build React interfaces, Express REST APIs, and database-backed web applications.',
  aboutParagraphs: [
    'I am a Computer Science graduate based in Lahore, Pakistan. My work focuses on building front-end interfaces in React and Tailwind CSS backed by Node.js, Express, MongoDB, and MySQL APIs.',
    'During a 6-month internship as a Full Stack Developer Intern at Hussain Chaudhury Consulting (HCC), I implemented and maintained application features across the stack, tested REST endpoints in Postman, and collaborated with the engineering team using Git and GitHub.',
  ],
  location: 'Lahore, Pakistan',
  email: 'zainshahid131@gmail.com',
  phone: '+92 300 8487251',
  languages: ['English', 'Urdu'],
  cvUrl: '/Zain_Shahid_CV.pdf',
  portraitUrl: '/zain-shahid.jpg',
  socials: {
    github: 'https://github.com/zainshahid-dev',
    linkedin: 'https://www.linkedin.com/in/zainshahidprofile/',
  },
};

export const TIMELINE_ITEMS = [
  {
    id: 'hcc-internship',
    type: 'Experience',
    title: 'Full Stack Developer Intern',
    organization: 'Hussain Chaudhury Consulting (HCC)',
    period: 'May 2026 – Nov 2026',
    highlights: [
      'Completed a 6-month internship contributing to assigned production features across front end and back end.',
      'Built and maintained React interfaces alongside Node.js and Express.js endpoints, testing REST APIs in Postman.',
      "Used Git and GitHub for daily version control; recognized in HCC's completion letter for dedication, technical knowledge, and professionalism.",
    ],
  },
  {
    id: 'ncbae-post-bs',
    type: 'Education',
    title: 'Post BS in Computer Sciences',
    organization: 'NCBA&E',
    period: '2024 – 2026',
    highlights: [
      'Studied software engineering, database systems, algorithms, and full-stack web development.',
    ],
  },
  {
    id: 'gcuf-adp',
    type: 'Education',
    title: 'ADP in Computer Sciences',
    organization: 'Govt. College University, Faisalabad',
    period: '2021 – 2023',
    highlights: [
      'Covered programming fundamentals, data structures, object-oriented design, and relational databases (CGPA: 2.88 / 4.0).',
    ],
  },
  {
    id: 'gulberg-ics',
    type: 'Education',
    title: 'Intermediate in Computer Science (ICS)',
    organization: 'Govt. College for Boys, Gulberg',
    period: '2019 – 2021',
    highlights: [
      'Pre-university coursework in computer science and mathematics.',
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'UI components, responsive layout, and Vite bundling.',
    iconName: 'Layout',
    skills: [
      { name: 'React', detail: 'Hooks & components' },
      { name: 'JavaScript (ES6+)', detail: 'Async flows & DOM' },
      { name: 'HTML5', detail: 'Semantic structure' },
      { name: 'CSS3', detail: 'Grid & Flexbox' },
      { name: 'Tailwind CSS', detail: 'Responsive styling' },
      { name: 'Vite', detail: 'Dev & build tooling' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'REST APIs, routing, validation, and server logic.',
    iconName: 'Server',
    skills: [
      { name: 'Node.js', detail: 'Server runtime' },
      { name: 'Express.js', detail: 'Routing & middleware' },
      { name: 'Python', detail: 'Scripting & logic' },
      { name: 'RESTful APIs', detail: 'CRUD & auth' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Data modeling, indexing, and query optimization.',
    iconName: 'Database',
    skills: [
      { name: 'MongoDB', detail: 'Schemas, indexes & pipelines' },
      { name: 'MySQL', detail: 'Relational tables & joins' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    description: 'Version control, endpoint testing, and performance tuning.',
    iconName: 'Wrench',
    skills: [
      { name: 'Git / GitHub', detail: 'Branching & reviews' },
      { name: 'Postman', detail: 'REST API testing' },
      { name: 'Core Web Vitals Optimization', detail: 'Code-splitting & lazy loading' },
    ],
  },
];

export const PROJECT_FILTERS = ['All', 'Full Stack', 'Backend & Architecture'];

export const PROJECTS = [
  {
    id: 'safarlink',
    title: 'SafarLink — Inter-City Transit & Ticket Booking Platform',
    category: 'Full Stack',
    image: '/projects/safarlink.png',
    imageAlt: 'SafarLink inter-city bus route search and ticket booking interface',
    liveUrl: 'https://safarlink-six.vercel.app/',
    githubUrl: 'https://github.com/zainshahid-dev/safarlink',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    description:
      'Inter-city transit booking app for searching routes, reserving passenger seats, managing travel passes, and handling cancellations and refunds.',
    highlights: [
      'Multi-passenger ticket booking and pass-management interface built mobile-first.',
      'Real-time route lookup with full reservation, cancellation, and refund state tracking.',
    ],
  },
  {
    id: 'trendvibez',
    title: 'TrendVibez — Full Stack E-Commerce Fashion Store',
    category: 'Full Stack',
    image: '/projects/trendvibez.png',
    imageAlt: 'TrendVibe online clothing store homepage for men, women, and kids',
    liveUrl: 'https://trendvibez.vercel.app',
    githubUrl: 'https://github.com/zainshahid-dev/trendvibez',
    techStack: ['React', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS'],
    description:
      'Online clothing store for men, women, and kids with product browsing, cart state, MySQL persistence, and checkout.',
    highlights: [
      'Implemented 10+ transactional email templates with duplicate-prevention checks and non-blocking delivery.',
      'Built custom audit logging to record key customer and order actions across checkout.',
    ],
  },
  {
    id: 'mern-architecture',
    title: 'Scalable MERN Web Architecture & API Engine',
    category: 'Backend & Architecture',
    image: '/projects/mern-architecture.svg',
    imageAlt: 'Architecture diagram of React client, Node and Express API layer, and MongoDB indexes',
    liveUrl: null,
    githubUrl: 'https://github.com/zainshahid-dev/mern-api-architecture',
    techStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Tailwind CSS'],
    description:
      'Component-driven MERN application pattern structured for fast initial loads, API validation, and concurrent database queries.',
    highlights: [
      'Added route code-splitting and lazy loading to improve Core Web Vitals metrics.',
      'Designed REST endpoints backed by indexed MongoDB schemas and aggregation pipelines.',
    ],
  },
];
