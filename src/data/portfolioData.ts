export type ProjectCategory = 'ALL' | 'FULL-STACK' | 'BACKEND & SYSTEMS' | 'OTHER';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  year: string;
  filterCategory: Exclude<ProjectCategory, 'ALL'>;
  categoryLabel: string;
  status: string;
  summary: string;
  problem: string;
  contribution: string[];
  implementation: string;
  tech: string[];
  github: string;
  live?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  organisation: string;
  location: string;
  date: string;
  detail: string;
}

export interface SkillGroup {
  category: string;
  items: {
    name: string;
    iconKey: string;
    color: string;
  }[];
}

export const personalInfo = {
  fullName: 'Akith Imsara De Silva',
  displayName: 'Akith De Silva',
  greeting: 'Hi, I am',
  role: 'Software Engineer / Full-Stack Developer',
  email: 'akithdesilva626@gmail.com',
  phone: '+94 71 879 6358',
  location: 'Moratuwa, Sri Lanka',
  github: 'https://github.com/akith22',
  linkedin: 'https://www.linkedin.com/in/akith-de-silva-957166317',
  cvPath: '/Akith_De_Silva_CV.pdf',
  formspreeEndpoint: 'https://formspree.io/f/xvgzyryg',
};

export const workExperience: ExperienceItem = {
  company: 'BANK OF CEYLON',
  role: 'Software Engineering Intern',
  period: 'June 2026 – December 2026',
  location: 'Colombo, Sri Lanka',
  summary:
    'Engineered internal enterprise web applications across the full stack using ASP.NET Core, React, TypeScript, and Microsoft SQL Server. Built multi-stage approval workflows, IT asset tracking modules, and Microsoft Active Directory account management features, while handling IIS deployments, role-based access control, database migrations, and Playwright end-to-end test automation.',
  highlights: [
    'Developed full-stack enterprise web applications with ASP.NET Core Web API, React, TypeScript, and Microsoft SQL Server.',
    'Implemented structured approval workflows and IT asset lifecycle tracking modules for operational teams.',
    'Built Microsoft Active Directory account management capabilities integrated with authentication and role-based access control.',
    'Managed schema evolution through structured database migrations and deployed production builds to IIS.',
    'Authored automated end-to-end verification suites using Playwright to validate critical user workflows prior to release.',
  ],
  technologies: [
    'ASP.NET Core',
    'C#',
    'React',
    'TypeScript',
    'Microsoft SQL Server',
    'Active Directory',
    'Playwright',
    'IIS',
  ],
};

export const aboutContent = {
  intro:
    'I am a Computer Science undergraduate at the Sri Lanka Institute of Information Technology (SLIIT) with hands-on experience building full-stack enterprise software and backend systems. My work centres on clean API architecture, relational data modelling, role-based security, and dependable web interfaces across Java, C#, TypeScript, and React.',
  pillars: [
    {
      id: 'backend',
      title: 'BACKEND ENGINEERING',
      description:
        'Designing RESTful services, role-based access control, JWT authentication, and relational database schemas with ASP.NET Core, Spring Boot, and Node.js.',
    },
    {
      id: 'fullstack',
      title: 'FULL-STACK DEVELOPMENT',
      description:
        'Developing type-safe React and TypeScript interfaces wired cleanly to backend workflows, approval systems, and operational dashboards.',
    },
    {
      id: 'testing',
      title: 'TESTING & DEPLOYMENT',
      description:
        'Validating end-to-end behaviour with Playwright, Selenium, JUnit, and Pytest, managing database migrations.',
    },
  ],
  education: {
    degree: 'BSc (Hons) Computer Science',
    institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
    location: 'Malabe, Sri Lanka',
    period: '2023 – 2027',
    gpa: '3.31 / 4.00',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Software Engineering & Agile SCRUM',
    ],
  },
};

export const skillGroups: SkillGroup[] = [
  {
    category: 'LANGUAGES',
    items: [
      { name: 'Java', iconKey: 'java', color: '#ED8B00' },
      { name: 'C#', iconKey: 'csharp', color: '#512BD4' },
      { name: 'TypeScript', iconKey: 'typescript', color: '#3178C6' },
      { name: 'JavaScript', iconKey: 'javascript', color: '#D4B813' },
      { name: 'C', iconKey: 'c', color: '#283593' },
    ],
  },
  {
    category: 'FRONTEND',
    items: [
      { name: 'React', iconKey: 'react', color: '#00A8CC' },
      { name: 'HTML5', iconKey: 'html5', color: '#E34F26' },
      { name: 'CSS3', iconKey: 'css3', color: '#1572B6' },
      { name: 'Tailwind CSS', iconKey: 'tailwind', color: '#06B6D4' },
      { name: 'Vite', iconKey: 'vite', color: '#646CFF' },
    ],
  },
  {
    category: 'BACKEND',
    items: [
      { name: 'ASP.NET Core', iconKey: 'dotnet', color: '#512BD4' },
      { name: 'Spring Boot', iconKey: 'springboot', color: '#6DB33F' },
      { name: 'Spring Security', iconKey: 'springsecurity', color: '#6DB33F' },
      { name: 'Node.js', iconKey: 'nodejs', color: '#339933' },
      { name: 'Express.js', iconKey: 'express', color: '#1A1A1A' },
    ],
  },
  {
    category: 'DATABASES',
    items: [
      { name: 'Microsoft SQL Server', iconKey: 'sqlserver', color: '#CC292B' },
      { name: 'MySQL', iconKey: 'mysql', color: '#4479A1' },
      { name: 'PostgreSQL', iconKey: 'postgresql', color: '#336791' },
    ],
  },
  {
    category: 'TESTING AND TOOLS',
    items: [
      { name: 'Git', iconKey: 'git', color: '#F05032' },
      { name: 'GitHub', iconKey: 'github', color: '#181717' },
      { name: 'Postman', iconKey: 'postman', color: '#FF6C37' },
      { name: 'Playwright', iconKey: 'playwright', color: '#2EAD33' },
      { name: 'JUnit', iconKey: 'junit', color: '#25A162' },
      { name: 'Jest', iconKey: 'jest', color: '#C21325' },
      { name: 'Selenium', iconKey: 'selenium', color: '#43B02A' },
      { name: 'Pytest', iconKey: 'pytest', color: '#0A9EDC' },
      { name: 'Maven', iconKey: 'maven', color: '#C71A36' },
      { name: 'Jira', iconKey: 'jira', color: '#0052CC' },
      { name: 'IIS', iconKey: 'iis', color: '#0078D4' },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'restroplate',
    index: '01',
    title: 'RestroPlate',
    tagline: 'Food Donation Management System',
    year: '2026',
    filterCategory: 'FULL-STACK',
    categoryLabel: 'Full-Stack Web Platform',
    status: 'Completed',
    summary:
      'A full-stack food donation platform connecting restaurants and donors with verified recipients through structured donation workflows and live inventory tracking.',
    problem:
      'Surplus food from restaurants and food providers often goes to waste due to fragmented manual coordination, lack of inventory visibility, and delayed pickup tracking.',
    contribution: [
      'Designed and implemented RESTful APIs in ASP.NET Core Web API for donation creation, inventory tracking, and status transitions.',
      'Built responsive React and TypeScript interfaces for donor submissions and recipient claims.',
      'Authored automated UI and API validation tests using Selenium and Pytest.',
      'Collaborated across sprints using Agile SCRUM practices and Jira issue tracking.',
    ],
    implementation:
      'Layered ASP.NET Core backend backed by Microsoft SQL Server with Entity Framework data models, paired with a modular React (Vite) TypeScript client and automated QA test coverage.',
    tech: ['React', 'TypeScript', 'ASP.NET Core', 'C#', 'Microsoft SQL Server', 'Selenium', 'Pytest'],
    github: 'https://github.com/RestroPlate',
  },
  {
    id: 'atlasfs',
    index: '02',
    title: 'AtlasFS',
    tagline: 'Distributed File Storage System',
    year: '2025',
    filterCategory: 'BACKEND & SYSTEMS',
    categoryLabel: 'Distributed Systems',
    status: 'Completed',
    summary:
      'A fault-tolerant distributed file system implementing Raft-based consensus, automated replication, and leader election across multiple storage nodes.',
    problem:
      'Single-node file storage fails under hardware crashes or network partitions, risking data loss and service downtime without coordinated state replication.',
    contribution: [
      'Implemented Raft consensus mechanics including leader election, heartbeats, and replicated log consistency.',
      'Engineered multi-node file distribution and automatic replication across cluster members.',
      'Structured the modular Maven project to support fault injection and recovery verification.',
    ],
    implementation:
      'Pure Java distributed architecture built with Maven, separating networking, consensus state machine logic, and chunked node storage for deterministic recovery.',
    tech: ['Java', 'Maven', 'Raft Consensus', 'Distributed Systems'],
    github: 'https://github.com/akith22/AtlasFS-Distributed-File-Storage-System',
  },
  {
    id: 'cvortex',
    index: '03',
    title: 'CVortex',
    tagline: 'Application Tracking System',
    year: '2026',
    filterCategory: 'FULL-STACK',
    categoryLabel: 'Enterprise / HR Systems',
    status: 'Completed',
    summary:
      'A full-stack Application Tracking System supporting the end-to-end hiring pipeline across Admin, Recruiter, and Candidate roles with stateless JWT authentication.',
    problem:
      'Hiring teams managing job postings, candidate resumes, and stage progression across spreadsheets lack role boundaries, auditability, and structured status visibility.',
    contribution: [
      'Secured 20+ REST endpoints using Spring Security and JWT token-based authentication with strict role separation.',
      'Built backend services for job postings, candidate applications, resume uploads, and application stage tracking.',
      'Created role-specific dashboards in React (Vite) tailored for admins, recruiters, and applicants.',
    ],
    implementation:
      'Spring Boot 3 and Spring Security stateless API layer backed by MySQL relational tables, consumed by a React SPA with protected route guards.',
    tech: ['Spring Boot', 'Spring Security', 'JWT', 'React', 'MySQL'],
    github: 'https://github.com/akith22/CVortex-application-tracking-system',
  },
  {
    id: 'diagnote',
    index: '04',
    title: 'DiagNote',
    tagline: 'Healthcare Management System',
    year: '2025',
    filterCategory: 'FULL-STACK',
    categoryLabel: 'Healthcare Platform',
    status: 'Completed',
    summary:
      'A unified healthcare management web application enabling doctors, patients, and laboratory technicians to coordinate appointments, prescriptions, and lab reports.',
    problem:
      'Clinical workflows spread across disconnected forms and paper prescriptions slow down coordination between consultations and laboratory diagnostics.',
    contribution: [
      'Developed three integrated clinical modules covering appointment scheduling, prescriptions, and lab report publishing.',
      'Implemented role-based access control across three user roles and built 15+ RESTful API endpoints.',
      'Delivered features iteratively under Agile SCRUM workflows tracked in Jira.',
    ],
    implementation:
      'Java Spring Boot REST backend with normalized MySQL clinical schemas, paired with a TypeScript (Vite) frontend and Node.js tooling.',
    tech: ['Spring Boot', 'Java', 'TypeScript', 'MySQL', 'Node.js'],
    github: 'https://github.com/akith22/DiagNote',
  },
  {
    id: 'testlang',
    index: '05',
    title: 'TestLang++',
    tagline: 'API Testing Domain-Specific Language',
    year: '2025',
    filterCategory: 'BACKEND & SYSTEMS',
    categoryLabel: 'Compiler & Developer Tools',
    status: 'Completed',
    summary:
      'A custom domain-specific language and compiler toolchain that translates concise declarative API test scripts into executable Java JUnit test suites.',
    problem:
      'Writing repetitive boilerplate HTTP assertion code in JUnit slows down API test authoring and obscures endpoint contracts.',
    contribution: [
      'Designed the formal lexical tokens and context-free grammar for declarative HTTP request and assertion scripts.',
      'Built the lexer and parser pipeline using Flex and Bison.',
      'Implemented code generation targeting clean, runnable JUnit test classes in Java.',
    ],
    implementation:
      'Classic compiler front-end built with Flex and Bison producing structured syntax trees that emit standard Java JUnit test source files.',
    tech: ['Java', 'Flex', 'Bison', 'JUnit', 'DSL Design'],
    github: 'https://github.com/akith22/TestLang',
  },
  {
    id: 'fungiflow',
    index: '06',
    title: 'FungiFlow',
    tagline: 'Mushroom Farm Operations System',
    year: '2025',
    filterCategory: 'FULL-STACK',
    categoryLabel: 'Operations & Inventory',
    status: 'Completed',
    summary:
      'An agricultural operations platform managing laboratory cultivation batches, stock inventory, and sales reporting through role-based dashboards.',
    problem:
      'Commercial mushroom farms need coordinated tracking across lab inoculation, batch yield inventory, and sales distribution to minimise spoilage and stock mismatches.',
    contribution: [
      'Built Spring Boot REST services managing lab batch lifecycles, inventory adjustments, and sales orders.',
      'Configured Spring Security access controls separating laboratory staff, inventory managers, and administrators.',
      'Implemented React operational views for monitoring batches, stock levels, and order history.',
    ],
    implementation:
      'Spring Boot and Spring Security backend over MySQL paired with a React frontend structured around role-driven operational modules.',
    tech: ['Spring Boot', 'React', 'MySQL', 'Spring Security'],
    github: 'https://github.com/akith22/FungiFlow',
  },
  {
    id: 'alerteye',
    index: '07',
    title: 'AlertEYE',
    tagline: 'Smart Wearable Drowsiness Detection',
    year: '2024',
    filterCategory: 'OTHER',
    categoryLabel: 'IoT & Mobile Hardware',
    status: 'Completed',
    summary:
      'A smart wearable hardware and mobile safety system that detects driver drowsiness via infrared eye-blink sensors and triggers real-time alerts with location telemetry.',
    problem:
      'Driver fatigue causes preventable road accidents when micro-sleep episodes go undetected during long-distance or late-night driving.',
    contribution: [
      'Interfaced Arduino microcontroller logic with infrared sensors to monitor prolonged eye-closure thresholds.',
      'Developed the companion Android application in Java to receive alerts and surface safety notifications.',
      'Integrated Firebase real-time synchronisation and Google Maps API for emergency location context.',
    ],
    implementation:
      'Embedded Arduino IR sensing unit communicating with a native Java Android companion app backed by Firebase and Google Maps API.',
    tech: ['Arduino', 'Java (Android)', 'Firebase', 'Google Maps API'],
    github: 'https://github.com/akith22/AlertEYE',
  },
];

export const achievements: AchievementItem[] = [
  {
    id: 'ssd-2025',
    title: 'Certificate of Achievement',
    event: 'Smart Sustainable Development (SSD) Conference 2025',
    organisation: '3rd International Conference on Smart Sustainable Development, Unitec',
    location: 'New Zealand',
    date: 'JAN 2025',
    detail: 'Recognised for research and engineering contribution at the 3rd International Conference on Smart Sustainable Development.',
  },
  {
    id: 'techno-2024',
    title: 'Top 20 Finalist',
    event: 'Startup Spark Competition — Techno 2024',
    organisation: 'IESL Student Chapter, University of Moratuwa',
    location: 'Sri Lanka',
    date: 'OCT 2024',
    detail: 'Selected among the top 20 finalist teams nationwide at the Startup Spark innovation competition hosted at Techno 2024.',
  },
];

export const navLinks = [
  { label: 'About Me', href: '#about', id: 'about' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Portfolio', href: '#portfolio', id: 'portfolio' },
];
