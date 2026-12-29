export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  organizationType: string;
  location: string;
  period: string;
  status: 'Current' | 'Completed';
  overview: string;
  achievements: string[];
  techStack: string[];
  highlightBadge?: string;
  projectUrl?: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  tech: string[];
  description: string;
  highlights: string[];
  githubUrl?: string;
  stats: string;
  isProprietary?: boolean;
}

export const experienceData: ExperienceItem[] = [
  {
    id: 'full-stack-ai-developer-saask-task',
    role: 'Full Stack AI Developer',
    organization: 'Saask Task',
    organizationType: 'SaaS & AI Integration',
    location: 'Remote, Canada',
    period: 'March 2026 – August 2026',
    status: 'Completed',
    highlightBadge: 'AI SaaS & Full Stack',
    overview:
      'Engineered full-stack SaaS production architectures for the SAASk platform, building an intelligent real-time AI Voice Assistant pipeline and fine-tuning domain-specific LLM architectures to deliver intelligent enterprise workflow automation.',
    achievements: [
      'Engineered core enterprise SaaS modules for the SAASk platform utilizing TypeScript, React, Next.js, and Node.js with modern component architectures.',
      'Developed and integrated an intelligent AI Voice Assistant featuring speech-to-text transcription, context-aware reasoning, and low-latency audio response streaming.',
      'Conducted domain-specific LLM tuning, optimizing system prompts, context-window embeddings, and inference parameters to maximize SaaS workflow precision.',
      'Designed and implemented high-performance RESTful APIs and WebSocket streaming channels, optimizing payload delivery, caching layers, and database queries.',
      'Collaborated seamlessly across distributed cross-functional teams in Agile development cycles, managing Git-based version control and peer code reviews.',
    ],
    techStack: [
      'TypeScript',
      'Next.js',
      'React',
      'Node.js',
      'AI Voice Assistant',
      'LLM Tuning',
      'REST APIs',
      'WebSockets',
      'Docker',
      'Git',
      'Agile',
    ],
  },
  {
    id: 'frontend-developer-intern-aks-global',
    role: 'Frontend Developer Intern',
    organization: 'AKS Global IT Services',
    organizationType: 'Software Development Firm',
    location: 'Dhaka, Bangladesh',
    period: 'October 2025 – January 2026',
    status: 'Completed',
    highlightBadge: 'Frontend Engineering',
    overview:
      'Engineered interactive, accessible frontend interfaces with React.js, integrating RESTful microservices and translating design mockups into pixel-perfect user experiences.',
    achievements: [
      'Developed responsive, accessible, and reusable UI components using React.js, JavaScript (ES6+), HTML5, and modern CSS3.',
      'Integrated RESTful APIs to connect interactive client-side interfaces with backend data layers and business logic.',
      'Partnered closely with backend engineers and UI/UX designers to implement customer-driven features and elevate overall application usability.',
      'Participated actively in daily Agile standups, code reviews, and Git-based collaborative workflows.',
    ],
    techStack: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'REST API Integration',
      'Git',
      'Responsive Design',
      'Agile',
    ],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'saask-ai-platform',
    title: 'SAASk Project',
    subtitle: 'Enterprise AI SaaS Platform with Voice Assistant & LLM Tuning',
    period: 'March 2026 – August 2026',
    tech: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Voice Assistant', 'LLM Tuning', 'REST APIs', 'WebSockets', 'Docker'],
    stats: 'Production SaaS · Voice AI & LLM Engine',
    isProprietary: true,
    description:
      'Enterprise-grade full-stack SaaS platform engineered during my engagement at Saask Task. Featured an intelligent real-time AI Voice Assistant pipeline and fine-tuned domain-specific Large Language Models (LLMs) to automate context-aware workflows, audio reasoning, and interactive user operations.',
    highlights: [
      'Engineered an end-to-end AI Voice Assistant integrating speech-to-text recognition, contextual reasoning, and low-latency synthesized audio response playback.',
      'Conducted domain-specific LLM tuning, optimizing system prompts, contextual embeddings, and inference parameters to maximize SaaS workflow execution accuracy.',
      'Architected scalable backend microservices and secure RESTful APIs with Node.js and TypeScript, handling high-concurrency client sessions with minimal latency.',
      'Built responsive, accessible UI modules in Next.js and React with live WebSocket streaming for instantaneous voice and text interactions.',
    ],
  },
  {
    id: 'store-management-pc',
    title: 'Store Management Software',
    subtitle: 'Retail ERP & Inventory Management PC Desktop Application',
    period: '2025',
    tech: ['Java Swing', 'React.js', 'AngularJS', 'REST APIs', 'Desktop GUI', 'PostgreSQL / MySQL', 'Event-Driven Architecture'],
    stats: 'Desktop & Web Hybrid ERP',
    isProprietary: true,
    description:
      'Production-ready retail and inventory management desktop application built with Java Swing for robust on-premise store operations, coupled with modern web management dashboards developed with React.js and AngularJS for remote administration and analytics.',
    highlights: [
      'Developed a high-performance offline-first desktop POS and inventory management GUI using Java Swing with multi-threaded data caching.',
      'Engineered web-based administrative analytics and inventory monitoring portals using React.js and AngularJS, interfacing with backend service APIs.',
      'Automated real-time stock reconciliation, invoice/receipt generation, barcode integration, and transaction audit trails across retail counters.',
      'Optimized relational database queries and schema designs to ensure sub-millisecond barcode lookups and reliable transaction rollbacks.',
    ],
  },
];

export interface Screenshot {
  label: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface OpenSourceProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  facts: string[];
  tech: string[];
  githubUrl: string;
  /** A project with pictures gets the full width of the page. */
  screenshots?: Screenshot[];
}

export const openSourceProjects: OpenSourceProject[] = [
  {
    id: 'extract-me',
    title: 'Extract me',
    subtitle: 'Reads invoices and receipts, and checks the numbers',
    description:
      'Turns PDFs, scans and spreadsheets into clean data, finds totals that do not add up, and compares invoices with a ledger. The AI model runs on your own computer, so financial documents stay private.',
    facts: [
      'Catches wrong totals, duplicates and missing fields',
      'Keeps a value only if it is printed in the document',
      'Read all 20 totals correctly in a test on sample files',
    ],
    tech: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'Ollama', 'Qwen 2.5', 'OCR', 'SQLite', 'Docker'],
    githubUrl: 'https://github.com/obaidulsaiki/Extract-me',
    screenshots: [
      {
        label: 'Review',
        src: '/images/projects/extract-me-review.webp',
        width: 1600,
        height: 950,
        alt: 'Review screen with the original invoice on the left, the extracted fields on the right, and a warning that the total is wrong',
        caption: 'The original invoice beside the extracted fields. The app noticed that the total is $500 too high.',
      },
      {
        label: 'Documents',
        src: '/images/projects/extract-me-documents.webp',
        width: 1600,
        height: 950,
        alt: 'Documents screen listing invoices with supplier, total and status, where some need review',
        caption: 'Every file with its supplier, total and status, and the reason when a person should look at it.',
      },
      {
        label: 'Reconcile',
        src: '/images/projects/extract-me-reconcile.webp',
        width: 1600,
        height: 700,
        alt: 'Reconcile screen where an invoice total of 3,630.00 differs from 4,000.00 in the ledger',
        caption: 'An invoice compared with a ledger. The two totals are different, so it is reported.',
      },
      {
        label: 'On a phone',
        src: '/images/projects/extract-me-mobile.webp',
        width: 780,
        height: 1688,
        alt: 'Documents screen on a phone',
        caption: 'The same list of documents on a small screen.',
      },
    ],
  },
  {
    id: 'edumaster',
    title: 'EduMaster',
    subtitle: 'Learning management system with an AI tutor',
    description:
      'A full-stack platform where students can ask questions about their course and get career guidance from a language model, alongside messaging, payments and certificates.',
    facts: ['104 REST endpoints', 'Role-based access with JWT and OTP', 'Automatic PDF certificates and invoices'],
    tech: ['Spring Boot', 'React', 'PostgreSQL', 'LangChain4j', 'Ollama', 'WebSocket'],
    githubUrl: 'https://github.com/obaidulsaiki/EduMaster-LearningManagementSystem',
  },
  {
    id: 'research-tracker',
    title: 'Research Tracker',
    subtitle: 'Desktop app for managing academic papers',
    description:
      'Looks up paper details by DOI and OpenAlex, catches duplicates, tracks every change and conference deadline, and charts co-author activity.',
    facts: ['32 REST endpoints', 'Version history with audit log', 'CSV, Excel and PDF export'],
    tech: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'PostgreSQL', 'Electron'],
    githubUrl: 'https://github.com/obaidulsaiki/research-tracker',
  },
];
