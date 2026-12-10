export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  category: string;
  badge?: string;
  date?: string;
  imagePath?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'languages' | 'backend' | 'databases' | 'tools';
}

export interface SkillCategory {
  id: 'languages' | 'backend' | 'databases' | 'tools';
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: string;
  period: string;
  highlights: string[];
  isCurrent: boolean;
  image: string;
  imagePlaceholder: string;
  imageAlt: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialDetail?: string;
  verifyUrl?: string;
  category: 'java' | 'python' | 'analytics' | 'aptitude' | 'internship';
  previewImage: string;
  documentUrl: string;
  documentType: 'pdf' | 'image';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  skills: string[];
}

export interface AIToolItem {
  name: string;
  logoUrl: string;
  darkSurface?: boolean;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Avijit Dagur',
    title: 'Software Developer & CSE Undergraduate',
    headline: 'Engineering Practical Software With Clarity and Precision.',
    summary:
      'Computer Science and Engineering undergraduate focused on building dependable software systems, backend services, and intuitive web experiences — combining strong fundamentals with modern AI-assisted engineering workflows.',
    location: 'Kolkata, West Bengal, India',
    avatarImage: '/assets/avatar.jpg?v=20261011_2',
    avatarPlaceholder: '/assets/avatar-placeholder.svg',
    portraitBackdrop: '/assets/portrait-oil-backdrop.jpg',
    links: {
      github: 'https://github.com/AvijitDagur12',
      linkedin: 'https://www.linkedin.com/in/avijit-dagur-ab28b2362',
      email: 'avijitdagur80@gmail.com',
      resume: '/assets/Avijit_Dagur_Resume.pdf',
    },
    aiTools: [
      {
        name: 'ChatGPT',
        logoUrl:
          'https://static.vecteezy.com/system/resources/previews/021/059/827/non_2x/chatgpt-logo-chat-gpt-icon-on-white-background-free-vector.jpg',
      },
      {
        name: 'DeepSeek',
        logoUrl:
          'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMibD-FjlafMB_3IMV_CJwsBbUZcrCCOCjd6e_IyBfhw&s',
      },
      {
        name: 'Gemini',
        logoUrl:
          'https://static.vecteezy.com/system/resources/previews/082/425/422/non_2x/gemini-logo-no-background-google-ai-assistant-brand-icon-free-png.png',
      },
      {
        name: 'Claude',
        logoUrl:
          'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm6apSUF124WCVSJrQncNFLL4fZjSKLBFax76Uhy_2rvXkgvs5QGd5yAM&s=10',
      },
      {
        name: 'Google Antigravity',
        logoUrl:
          'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIYQgFajcf_66t1DgEEY61ZUa5n-Q3pndrYFlm7qTMCxvbwGr5bu3MOHOl&s=10',
      },
      {
        name: 'Cursor',
        logoUrl: 'https://img.icons8.com/nolan/1200/cursor-ai.jpg',
      },
      {
        name: 'Codex',
        logoUrl:
          'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/codex-color.png',
        darkSurface: true,
      },
    ] as AIToolItem[],
  },

  about: {
    eyebrow: 'Personal Narrative',
    heading: 'Driven by Fundamentals, Built for Real-World Utility',
    lead:
      'I approach software development with an engineer’s curiosity and a builder’s discipline — turning concrete problems into reliable, maintainable applications.',
    bio: [
      'Currently pursuing a B.Tech in Computer Science and Engineering at Swami Vivekananda University after earning a Diploma in Computer Science from Brainware University, my path has been shaped by consistent hands-on practice alongside formal engineering study.',
      'Across academic coursework, independent builds, and team initiatives, I have gained practical experience in software development, structured testing, debugging, and collaborative delivery. I care deeply about writing clear, dependable code and understanding how every layer fits together.',
      'Technology moves quickly, and I make it a habit to keep learning — exploring new frameworks, sharpening problem-solving techniques, and refining my engineering habits so each application I build is cleaner and more capable than the last.',
    ],
    pillars: [
      {
        title: 'Practical Application Building',
        description:
          'Translating real user requirements into structured, working software rather than abstract exercises.',
      },
      {
        title: 'Testing & Debugging Rigor',
        description:
          'Validating edge cases, tracing bottlenecks, and ensuring predictable behavior before shipping.',
      },
      {
        title: 'Collaborative Execution',
        description:
          'Working effectively in team environments with shared codebases, clean commits, and clear communication.',
      },
      {
        title: 'Continuous Engineering Growth',
        description:
          'Deliberately expanding technical breadth while reinforcing core computer science principles.',
      },
    ],
    highlights: [
      { label: 'Current Study', value: 'B.Tech CSE · SVU' },
      { label: 'Prior Qualification', value: 'Diploma CS · Brainware' },
      { label: 'Engineering Focus', value: 'Development & Testing' },
      { label: 'Availability', value: 'Internships & Roles' },
    ],
  },

  projects: [
    {
      id: 'digital-panchayat-portal',
      title: 'Digital Panchayat Portal',
      tagline: 'E-Governance & Digital Public Service Platform',
      description:
        'A dedicated web portal designed to modernize village-level civic workflows and citizen access to public services, centered on accessible digital interfaces and transparent record delivery.',
      tags: ['React', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
      category: 'Full Stack / Public Tech',
      badge: 'Public Service Tech',
      date: 'Academic Project',
      liveUrl: 'https://irhpala-panchayat-client.vercel.app/',
      imagePath: '/assets/panchayet-project.png',
    },
    {
      id: 'ztag',
      title: 'Ztag / PhotoCollab',
      tagline: 'Collaborative Photo Platform & Progressive Web App',
      description:
        'A web and PWA application engineered for snappy responsiveness, offline-ready considerations, and fluid mobile interactions for fast visual content access.',
      tags: ['Web App', 'PWA', 'JavaScript', 'Responsive UI', 'Frontend'],
      category: 'Web & Mobile PWA',
      badge: 'PWA Project',
      date: 'Web / PWA Project',
      liveUrl: 'https://photocollab.vercel.app/',
      imagePath: '/assets/ztag-project.png',
    },
    {
      id: 'moneytrack',
      title: 'Finance Dashboard',
      tagline: 'Personal Expense Tracking & Financial Ledger',
      description:
        'A practical financial tracker featuring user authentication, expense classification, ledger history, and structured database operations for personal budget management.',
      tags: ['Full Stack', 'Authentication', 'Database Ops', 'Expense Ledger', 'CRUD'],
      category: 'FinTech & Utilities',
      badge: 'Database & Auth',
      date: 'Full Stack Project',
      liveUrl: 'https://zorvyn-finance-dashboard-test.vercel.app/',
      imagePath: '/assets/finance-project.png',
    },
    {
      id: 'volumex',
      title: 'VolumeX Android App',
      tagline: 'Native Android Audio & Volume Management Utility',
      description:
        'A native Android application built for quick, centralized volume control across audio streams with a floating assistant and device quick-settings integration.',
      tags: ['Android', 'Java', 'Mobile Utility', 'Audio Control'],
      category: 'Mobile Application',
      badge: 'Android App',
      date: 'Android Project',
      githubUrl: 'https://github.com/AvijitDagur12/VolumeX',
      liveUrl: 'https://github.com/AvijitDagur12/VolumeX/releases/latest/download/app-release.apk',
      imagePath: '/assets/mobile3.png',
    },
  ] as Project[],

  skillCategories: [
    {
      id: 'languages',
      title: 'Languages & Foundations',
      subtitle: 'Core programming languages, algorithms, and web markup',
      items: [
        { id: 'c', name: 'C', category: 'languages' },
        { id: 'java', name: 'Java', category: 'languages' },
        { id: 'dsa', name: 'Data Structures & Algorithms (DSA)', category: 'languages' },
        { id: 'javascript', name: 'JavaScript', category: 'languages' },
        { id: 'html', name: 'HTML', category: 'languages' },
        { id: 'css', name: 'CSS', category: 'languages' },
      ],
    },
    {
      id: 'backend',
      title: 'Frameworks & Runtimes',
      subtitle: 'Backend services, full-stack frameworks, and modern UI',
      items: [
        { id: 'springboot', name: 'Java Spring Boot', category: 'backend' },
        { id: 'nodejs', name: 'Node.js', category: 'backend' },
        { id: 'react', name: 'React', category: 'backend' },
        { id: 'nextjs', name: 'Next.js', category: 'backend' },
      ],
    },
    {
      id: 'databases',
      title: 'Databases & Persistence',
      subtitle: 'Relational, document, and cloud-hosted data stores',
      items: [
        { id: 'mysql', name: 'MySQL', category: 'databases' },
        { id: 'oracle', name: 'Oracle Database', category: 'databases' },
        { id: 'mongodb', name: 'MongoDB', category: 'databases' },
        { id: 'supabase', name: 'Supabase', category: 'databases' },
      ],
    },
    {
      id: 'tools',
      title: 'Workflow & Tooling',
      subtitle: 'Version control, collaboration, and API testing',
      items: [
        { id: 'git', name: 'Git', category: 'tools' },
        { id: 'github', name: 'GitHub', category: 'tools' },
        { id: 'postman', name: 'Postman', category: 'tools' },
      ],
    },
  ] as SkillCategory[],

  education: [
    {
      id: 'btech-cse',
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Swami Vivekananda University',
      status: 'Currently Pursuing',
      period: 'Aug 2025 – Present',
      isCurrent: true,
      image: '/assets/svu-campus.jpg',
      imagePlaceholder: '/assets/svu-campus-placeholder.svg',
      imageAlt: 'Swami Vivekananda University Campus',
      highlights: [
        'In-depth focus on Advanced Data Structures, Algorithms, and Object-Oriented Software Engineering.',
        'Comprehensive coursework in Database Management Systems (DBMS), Operating Systems, and Computer Networks.',
        'Actively applying engineering concepts in software systems and backend architectures.',
      ],
    },
    {
      id: 'diploma-cse',
      degree: 'Diploma in Computer Science and Engineering',
      institution: 'Brainware University',
      status: 'Completed in 2025',
      period: 'Aug 2022 – Jul 2025',
      isCurrent: false,
      image: '/assets/bwu-campus.jpg',
      imagePlaceholder: '/assets/brainware-campus-placeholder.svg',
      imageAlt: 'Brainware University Campus',
      highlights: [
        'Established core competence in procedural & object-oriented programming (C, Java).',
        'Completed hands-on practical assignments in relational databases (SQL) and web application technologies.',
        'Delivered academic capstone software projects with team-based version control.',
      ],
    },
  ] as EducationItem[],

  certifications: [
    {
      id: 'java-fundamentals',
      name: 'Java for Beginners',
      issuer: 'Infosys Springboard',
      issueDate: 'Completed Jan 18, 2026',
      credentialDetail: 'Issued Oct 11, 2026',
      verifyUrl: 'https://verify.onwingspan.com',
      category: 'java',
      previewImage: '/assets/certificates/java-preview-crisp.png',
      documentUrl: '/assets/certificates/java-for-beginners-infosys.pdf',
      documentType: 'pdf',
    },
    {
      id: 'python',
      name: 'Learning Python',
      issuer: 'Infosys Springboard',
      issueDate: 'Completed Dec 29, 2025',
      credentialDetail: 'Issued Jan 1, 2026',
      verifyUrl: 'https://verify.onwingspan.com',
      category: 'python',
      previewImage: '/assets/certificates/python-preview-crisp.png',
      documentUrl: '/assets/certificates/learning-python-infosys.pdf',
      documentType: 'pdf',
    },
    {
      id: 'deloitte-data-analytics',
      name: 'Data Analytics Job Simulation',
      issuer: 'Deloitte (Forage)',
      issueDate: 'September 8, 2025',
      credentialDetail: 'Data Analysis & Forensic Technology',
      category: 'analytics',
      previewImage: '/assets/certificates/deloitte-preview-crisp.png',
      documentUrl: '/assets/certificates/deloitte-data-analytics.pdf',
      documentType: 'pdf',
    },
    {
      id: 'lcat-labmentix',
      name: 'LCAT — Internship Common Aptitude Test',
      issuer: 'Labmentix',
      issueDate: 'September 8, 2025',
      credentialDetail: 'Cert No: LCAT-2025-5C207E',
      category: 'aptitude',
      previewImage: '/assets/certificates/lcat-preview-crisp.png',
      documentUrl: '/assets/certificates/lcat-certificate-avijit-dagur.pdf',
      documentType: 'pdf',
    },
    {
      id: 'webguru-nodejs-mongodb',
      name: 'Internship Programme: Node.js with MongoDB',
      issuer: 'Webguru Infosystems Pvt. Ltd.',
      issueDate: 'Nov 13 – Dec 13, 2024',
      credentialDetail: 'Issued Jan 14, 2025 · SL No: WG/Nov-24/188',
      category: 'internship',
      previewImage: '/assets/certificates/webguru-nodejs-mongodb-internship.jpeg',
      documentUrl: '/assets/certificates/webguru-nodejs-mongodb-internship.jpeg',
      documentType: 'image',
    },
  ] as CertificationItem[],

  experiences: [
    {
      id: 'webhibe-internship',
      role: 'Node.js Intern',
      company: 'WebHibe Technologies',
      duration: 'Oct 2024 – Dec 2024 · 2 months',
      description:
        'Gained practical exposure to Node.js fundamentals, asynchronous programming, REST APIs, CRUD operations, debugging, and server-side JavaScript applications.',
      skills: ['Node.js', 'JavaScript', 'REST APIs', 'Backend Basics'],
    },
  ] as ExperienceItem[],
};
