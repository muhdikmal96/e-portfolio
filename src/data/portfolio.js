export const profile = {
  fullName: 'Muhammad Ikmal Bin Russli',
  shortName: 'Ikmal',
  roleTarget: 'Software QA · Testing · System Analyst Intern',
  availabilityBadge: 'Available for Degree Internship · Feb – Jul 2027',
  internshipPeriod: '15 February 2027 – 2 July 2027 (20 Weeks)',
  location: 'Melaka, Malaysia · Open to Relocation & Hybrid',
  portrait: '/images/ikmal-profile.jpg',
  portraitAlt: 'Portrait of Muhammad Ikmal Bin Russli',
  headline:
    'Software QA & Testing Intern with full-stack system knowledge.',
  summary:
    'With a Diploma in Computer Science (CS110) and prior internship experience building the Drone Training Evaluation System at TF UTeM, I am now completing my B.IS (Hons.) in Information Systems Engineering (CS266) at UiTM Melaka Kampus Jasin.',
  email: 'muhdikmal0425@gmail.com',
  phone: '+60 19-437 4069',
  phoneHref: 'tel:+60194374069',
  whatsappHref: 'https://wa.me/60194374069',
  githubUrl: 'https://github.com/muhdikmal96',
  githubHandle: 'muhdikmal96',
  linkedinUrl: 'https://www.linkedin.com/in/ikmalrussli',
  linkedinHandle: 'linkedin.com/in/ikmalrussli',
  heroMetrics: [
    { value: 3, suffix: '', label: 'Web Systems Built' },
    { value: 2, suffix: '', label: 'Verified QA Certs' },
    { value: 5.5, decimals: 1, suffix: ' mo', label: 'Prior Intern (TF UTeM)' },
    { value: 20, suffix: ' wks', label: '2027 Intern Window' },
  ],
  quickFacts: [
    {
      label: 'Target Roles',
      value: 'Software QA, UAT, or System Analyst Intern',
    },
    {
      label: 'Internship Window',
      value: '15 Feb – 2 Jul 2027 (20 wks)',
    },
    {
      label: 'Prior Internship',
      value: 'TF UTeM (Sep 2024 – Feb 2025)',
    },
    {
      label: 'Academic Track',
      value: 'CS110 → CS266 (UiTM Jasin)',
    },
  ],
};

export const featuredProjects = [
  {
    id: 'uitm-rental-system',
    index: '01',
    title: 'UiTM Rental Accommodation & Housemate Matching System',
    category: 'Final Year Project · Solo Build & Automated Testing',
    timeline: '2026 – Present',
    role: 'Solo Builder · Full-Stack & QA Verification',
    client: 'UiTM Melaka Kampus Jasin Off-Campus Housing',
    summary:
      'A deployed three-role off-campus housing web app connecting UiTM Jasin students with verified rental listings, lifestyle-based housemate matching, landlord e-KYC verification, and digital tenancy agreements.',
    problem:
      'Off-campus students at UiTM Jasin relied on scattered WhatsApp groups and unverified listings to find rooms, resulting in rental scams, informal deposit disputes, and mismatched housemates.',
    solution:
      'Built and deployed a Dockerized Laravel 12 + Neon PostgreSQL web app on Google Cloud Run (nrstay.app) serving Students, Landlords, and Admins. Combines a weighted housemate compatibility engine, MyKad + selfie Python face verification, PDF tenancy agreements, deposit checks, and admin governance reports.',
    interactiveModules: [
      {
        id: 'matching',
        label: 'Housemate Matching',
        code: 'Student Matching & Chat',
        summary:
          'Students set lifestyle preferences and priority weights to rank compatible housemates, compare rooms, and message matches directly in-app.',
        stack: ['PostgreSQL', 'Laravel 12', 'Alpine.js'],
      },
      {
        id: 'ekyc',
        label: 'Landlord e-KYC',
        code: 'Python Face Verification',
        summary:
          'Landlords submit MyKad and selfie photos checked by a Python verification service, alongside utility bills and room inventory reviewed by admins before listings go live.',
        stack: ['Python', 'AWS S3', 'Role-Based Auth'],
      },
      {
        id: 'tenancy',
        label: 'Tenancy & Admin',
        code: 'Agreements · Deposits · Reports',
        summary:
          'Handles rental applications, electronic tenancy agreements with PDF export, deposit receipt verification, confidential landlord complaints, and CSV/Excel admin reports.',
        stack: ['PostgreSQL', 'PHPUnit', 'Sentry'],
      },
    ],
    engineeringHighlights: [
      'System is fully built, tested with automated PHPUnit feature tests, and monitored in production with Sentry; final thesis documentation is in progress ahead of Viva (2–3 February 2027).',
      'Integrated a Python e-KYC face-verification service for landlord identity checks with manual admin review fallback and validation guardrails.',
      'Built room-level inventory, weighted housemate compatibility ranking, digital tenancy agreements (PDF), and deposit receipt verification workflows.',
      'Deployed 24/7 on Google Cloud Run (nrstay.app) with Neon serverless PostgreSQL, Docker, and AWS S3 object storage.',
    ],
    techStack: [
      'PHPUnit',
      'Sentry',
      'Laravel 12',
      'Neon PostgreSQL',
      'Google Cloud Run',
      'Python (e-KYC)',
      'Docker',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/muhdikmal96/uitm-rental-system',
    liveUrl: 'https://nrstay.app',
    statusLabel: 'Live on nrstay.app · Viva Feb 2027',
  },
  {
    id: 'employee-leave-management',
    index: '02',
    title: 'Employee Leave Management System (Team PYXIS)',
    category: 'Full-SDLC Team Project · Sem 3 to Sem 5',
    timeline: '2025 – 2026',
    role: 'Requirements Analyst, Java Developer, HCI & QA Documentation',
    client: 'Klinik Pergigian Dr. Mohammad Rembau',
    image: '/images/pyxis-elms-showcase.jpg',
    imageAlt:
      'Team PYXIS showcasing the Employee Leave Management System built for Klinik Pergigian Dr. Mohammad Rembau with test case binders',
    imageCaption:
      'Team PYXIS final showcase booth for Klinik Pergigian Dr. Mohammad Rembau — complete with test documentation binders and live Java demo.',
    summary:
      'A web-based employee leave application and approval system built for Klinik Pergigian Dr. Mohammad Rembau across three semesters—unifying system design, database engineering, enterprise Java, and HCI into one deliverable.',
    problem:
      'Manual leave tracking at the dental clinic made it difficult for management to verify remaining leave balances, prevent overlapping staff absences, and keep auditable approval records.',
    solution:
      'Gathered clinic requirements in Semester 3, designed the database schema, UI/HCI layouts, and Java Jakarta EE web application in Semester 4, and co-authored the Software Test Description (STD), Software Test Report (STR), and test cases in Semester 5 for independent evaluation by another team.',
    engineeringHighlights: [
      'Semester 3 (ISP501): Gathered clinic workflows and wrote functional/non-functional system requirements.',
      'Semester 4 (ISP551, ICT502, CSC584, ICT551): Built system architecture, Oracle database schema, HCI-aligned UI, and Java JSP/Servlet MVC modules.',
      'Semester 5 (ISP601): Co-authored Software Test Description (STD), Software Test Report (STR), and structured test cases for independent cross-team evaluation.',
      'Delivered a working centralized leave system tailored to real clinic staff workflows.',
    ],
    techStack: [
      'Java 17',
      'Jakarta EE (JSP/Servlet)',
      'Oracle Database',
      'Bootstrap 5',
      'MVC / DAO',
      'HCI (ICT551)',
      'System Testing',
    ],
    githubUrl: 'https://github.com/muhdikmal96/Employee-Leave-System',
    liveUrl: null,
    statusLabel: 'Completed · Team Project',
  },
];

export const qaHighlight = {
  badge: 'Software QA · Independent Testing',
  title: 'Independent QA Tester — Catering Equipment Management System (CEMS)',
  subtitle: 'Cross-Team Functional Testing & Defect Verification',
  image: '/images/cems-qa-testing.jpg',
  imageAlt:
    'Independent QA testing session evaluating the Catering Equipment Management System (CEMS)',
  imageCaption:
    'Evaluating another team’s Catering Equipment Management System (CEMS) during live system testing with our test documentation suite.',
  description:
    'In Semester 5 (ISP601), while our team prepared the STD, STR, and test cases for another group to evaluate Team PYXIS, I served as an independent QA tester evaluating another team’s Catering Equipment Management System (CEMS). Acting as an external QA reviewer trained me to challenge assumptions, catch edge-case bugs, and write clear reproduction steps for developers.',
  deliverables: [
    'Evaluated the external team’s CEMS system through structured black-box testing',
    'Executed functional, boundary-value, and UI validation across live devices',
    'Logged reproducible bug reports and verified fixes before final sign-off',
  ],
};

export const skillGroups = [
  {
    id: 'engineering',
    category: 'Software QA, Testing & Systems Analysis',
    description: 'End-to-end quality verification, structured test documentation, and systems analysis.',
    items: [
      'Manual & Black-Box Testing',
      'UAT Execution',
      'STD & STR Documentation',
      'Test Case Design',
      'Defect Reporting & Verification',
      'Playwright (E2E Automation)',
      'Postman (REST API Testing)',
      'PHPUnit',
      'Requirements & UML / ERD',
    ],
  },
  {
    id: 'database',
    category: 'Database, Cloud & Monitoring',
    description: 'Inspecting relational data, validating schemas, cloud deployment, and error tracking.',
    items: [
      'PostgreSQL (Neon)',
      'Oracle Database',
      'MySQL',
      'Google Cloud Run',
      'Docker',
      'AWS S3 Storage',
      'Sentry Monitoring',
      'Git & GitHub',
      'AI-Assisted Workflows (Claude, Codex, Antigravity)',
    ],
  },
  {
    id: 'backend',
    category: 'Back-End & Enterprise',
    description: 'Understanding server-side logic, auth flows, and APIs to diagnose defects at the root.',
    items: [
      'PHP 8.2+',
      'Laravel 12',
      'Java 17 (Jakarta EE)',
      'Python (e-KYC Service)',
      'PHPMailer & Auth Flows',
      'Role-Based Access Control',
      'MVC & DAO Architecture',
    ],
  },
  {
    id: 'frontend',
    category: 'Web & Front-End',
    description: 'Building and validating responsive, accessible interfaces grounded in HCI principles.',
    items: [
      'HTML5 & CSS3',
      'JavaScript (ES6+)',
      'React & Vite',
      'Tailwind CSS',
      'Alpine.js',
      'Laravel Blade',
      'Bootstrap 5',
      'UI / HCI Design',
    ],
  },
];

export const experience = [
  {
    role: 'Industrial Training Intern (Diploma CS110)',
    organization: 'Teaching Factory UTeM (TF UTeM)',
    location: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    period: '9 Sep 2024 – 21 Feb 2025',
    duration: '5.5 Months',
    summary:
      'Built the Drone Training Evaluation System (DTES) in PHP, MySQL, HTML/CSS, and JavaScript to digitize evaluator onboarding, flight and drone test checklists, result scoring, email recovery via PHPMailer, and automated evaluation reports. Also assisted with workstation diagnostics and breakdown reporting for the TF Design Studio.',
    highlights: [
      'Designed the MySQL database schema (ERD) and backend modules for evaluator login, flight checklists, and test results.',
      'Implemented automated report generation and PHPMailer email workflows for evaluators.',
      'Prepared hardware breakdown reports and supported technical maintenance in the Design Studio.',
    ],
    tags: ['PHP', 'MySQL', 'JavaScript', 'PHPMailer', 'DTES System', 'IT Support'],
  },
];

export const leadership = [
  {
    role: 'Assistant Program Director (Main Committee)',
    event: 'The Smart Revolution: Innovating the Future Through ISE',
    context: 'ISP573 Academic Industry Forum · UiTM Melaka Kampus Jasin',
    date: '9 Dec 2025',
    scale: '71 Students · 3 Industry & Academic Speakers',
    summary:
      'Co-led planning, committee coordination, rehearsals, and execution across three CS266 cohorts (CDCS2664A–C). Hosted guest speakers from AMTIS Solution Sdn. Bhd., Teleme Technologies Sdn. Bhd., and Universiti Putra Malaysia (UPM).',
    tags: ['Main Committee', 'Event Operations', 'Stakeholder Coordination'],
  },
  {
    role: 'Onsite Activity Facilitator (AJK Onsite Activity)',
    event: 'SULAM — Project Netizen Hero! Be Smart, Be Kind, Be Responsible',
    context: 'ICT652 Community Outreach · PTAR, UiTM Melaka Kampus Jasin',
    date: '3 Dec 2026',
    scale: '79 Students (SMK Iskandar Shah) · 271 Total Across 3 Schools',
    summary:
      'Facilitated interactive 5-checkpoint learning stations guiding secondary school students on ethical IT usage, digital citizenship, and practical online security awareness.',
    tags: ['IT Ethics & Security', 'Technical Communication', 'SULAM Outreach'],
  },
];

export const certifications = [
  {
    title: 'Introduction to Playwright',
    issuer: 'Test Automation University (Applitools)',
    date: 'Dec 2026',
    credentialId: '7c2e8417',
    credentialUrl: 'https://testautomationu.applitools.com/certificate/?id=7c2e8417',
    summary:
      'Completed end-to-end browser automation fundamentals covering Playwright test runner, locators, assertions, Page Object Model (POM), visual regression, and Trace Viewer debugging.',
    tags: ['Playwright', 'E2E Automation', 'Page Object Model', 'Trace Viewer'],
  },
  {
    title: 'API Beginner Path (v12)',
    issuer: 'Postman Academy · Verified via Credly',
    date: 'Dec 2026',
    credentialId: '966db03e-9a84-4bbe-a9c8-6c18338ecc95',
    credentialUrl:
      'https://www.credly.com/badges/966db03e-9a84-4bbe-a9c8-6c18338ecc95/linked_in_profile',
    summary:
      'Earned Postman’s official digital badge covering REST API workflows, HTTP methods & status codes, collections, request testing, and automated post-response assertions.',
    tags: ['Postman', 'REST API Testing', 'Assertions', 'Credly Verified'],
  },
];

export const education = {
  degrees: [
    {
      level: 'Bachelor’s Degree (Final Year)',
      code: 'CS266',
      title: 'Bachelor of Information Systems (Hons.) Information Systems Engineering',
      institution: 'Universiti Teknologi MARA (UiTM) Cawangan Melaka, Kampus Jasin',
      faculty: 'College of Computing, Informatics and Mathematics',
      period: 'Mar 2025 – Jul 2027 (Expected)',
      highlight: 'CST699 Industrial Training · 20 Weeks (15 Feb – 2 Jul 2027)',
    },
    {
      level: 'Diploma Foundation',
      code: 'CS110',
      title: 'Diploma in Computer Science',
      institution: 'Universiti Teknologi MARA (UiTM) Cawangan Melaka, Kampus Jasin',
      faculty: 'College of Computing, Informatics and Mathematics',
      period: 'Oct 2022 – Feb 2025 · Interned at TF UTeM',
      highlight:
        'Credit-exempted directly into Degree Part 3 with strong grounding in Programming I & II, Object-Oriented Programming, Data Communication, and Front-End fundamentals.',
    },
  ],
  coursework: [
    { code: 'ISP501', name: 'System Requirements & Analysis' },
    { code: 'ISP551', name: 'System Design & Architecture' },
    { code: 'ICT502', name: 'Database Engineering' },
    { code: 'CSC584', name: 'Enterprise Programming' },
    { code: 'ICT551', name: 'Human Computer Interaction' },
    { code: 'ICT602', name: 'Mobile Technology & Development' },
    { code: 'ISP601', name: 'System Testing & Evolution' },
    { code: 'ISP622', name: 'Intelligent Systems' },
    { code: 'ITT588', name: 'Front-End Technology' },
  ],
};
