export const personalInfo = {
  name: "Anushya Eswari A.",
  role: "Aspiring Software Engineer & AI Engineer",
  headline: "Aspiring Software Engineer | Python | Full-Stack Development | AI & Generative AI",
  shortIntro: "I am an MSc Computer Science student passionate about software development, full-stack web development, artificial intelligence, and Generative AI. I enjoy building practical applications, solving programming problems, exploring LLM-based technologies, and creating AI-powered solutions.",
  location: "India",
  education: "M.Sc. Computer Science",
  focus: "Software Development, Full-Stack Development & AI",
  email: "anushyaeswari.a@gmail.com", // Placeholder / recruiter contact
  github: "https://github.com/anushya-eswari",
  linkedin: "https://linkedin.com/in/anushya-eswari",
  resumeFileName: "Anushya_Eswari_Resume.pdf",
};

export const educationList = [
  {
    degree: "M.Sc. Computer Science",
    institution: "Valliammal College for Women",
    period: "2025 – 2027",
    cgpa: "8.5",
    status: "Currently Pursuing",
    highlights: [
      "Advanced Computing, Object-Oriented Architecture, and Algorithm Design",
      "Specialized exploration in Full-Stack Python Frameworks and Artificial Intelligence",
      "Focusing on LLMs, Generative AI pipelines, and Practical System Implementations"
    ]
  },
  {
    degree: "B.Sc. Computer Science",
    institution: "Anna Adarsh College for Women",
    period: "2022 – 2025",
    cgpa: "8.0",
    status: "Completed",
    highlights: [
      "Strong foundation in Core Computer Science, Data Structures, and RDBMS",
      "Software Engineering methodologies and Web Development fundamentals",
      "Built practical academic projects in Python, Database Management, and Web Technologies"
    ]
  }
];

export const experienceList = [
  {
    role: "Full Stack Python Intern",
    company: "BICS Global",
    period: "1 Month Duration",
    type: "Internship",
    description: "Completed a practical Full Stack Python internship involving web development concepts, assignments, tests, and hands-on practical learning. Developed an interest in Full-Stack Development through practical exposure to Python-based web technologies.",
    highlights: [
      "Gained hands-on exposure to Python web development and backend architecture concepts",
      "Completed structured assignments, coding assessments, and practical implementation tests",
      "Solidified understanding of end-to-end full-stack workflows from data handling to presentation"
    ],
    skills: ["Python", "Web Development", "Backend Architecture", "Full Stack Concepts"]
  }
];

export const skillCategories = [
  {
    name: "Programming",
    icon: "Code2",
    description: "Core languages for algorithmic problem solving and backend systems",
    skills: [
      { name: "Python", level: "Core Strength", badge: "Primary" },
      { name: "Java", level: "Intermediate", badge: "OOP" }
    ]
  },
  {
    name: "Web Development",
    icon: "Globe",
    description: "Modern full-stack frameworks and responsive UI technologies",
    skills: [
      { name: "Django", level: "Full-Stack Backend", badge: "Framework" },
      { name: "Node.js", level: "Backend Services", badge: "Runtime" },
      { name: "React.js", level: "Modern Frontend", badge: "UI Library" },
      { name: "HTML5", level: "Semantic Markup", badge: "Core" },
      { name: "CSS3", level: "Styling & Flex/Grid", badge: "Core" }
    ]
  },
  {
    name: "Databases",
    icon: "Database",
    description: "Relational and document databases for structured and scalable storage",
    skills: [
      { name: "MySQL", level: "Relational Queries", badge: "RDBMS" },
      { name: "PostgreSQL", level: "Relational DBMS", badge: "RDBMS" },
      { name: "MongoDB", level: "NoSQL Documents", badge: "NoSQL" },
      { name: "SQLite", level: "Embedded Database", badge: "Lightweight" }
    ]
  },
  {
    name: "AI & Generative AI",
    icon: "Sparkles",
    description: "Exploring state-of-the-art LLMs, RAG architectures, and AI systems",
    skills: [
      { name: "LLMs", level: "Exploring & Integrating", badge: "AI" },
      { name: "Generative AI", level: "Active Learning", badge: "GenAI" },
      { name: "RAG", level: "Architecture Exploration", badge: "RAG" },
      { name: "AI Agents", level: "Autonomous Workflows", badge: "Agents" },
      { name: "Prompt Engineering", level: "Optimization & Eval", badge: "Technique" }
    ]
  },
  {
    name: "AI Frameworks",
    icon: "Cpu",
    description: "Modern orchestration frameworks for generative applications",
    skills: [
      { name: "LangChain", level: "Chains & Memory", badge: "Framework" },
      { name: "LangGraph", level: "Stateful Agent Graphs", badge: "Multi-Agent" }
    ]
  },
  {
    name: "Developer Tools",
    icon: "Wrench",
    description: "Essential tooling for version control, debugging, and API testing",
    skills: [
      { name: "Git", level: "Version Control", badge: "VCS" },
      { name: "GitHub", level: "Code Collaboration", badge: "Platform" },
      { name: "VS Code", level: "Primary IDE", badge: "Editor" },
      { name: "MySQL Workbench", level: "DB Administration", badge: "Tool" },
      { name: "Postman", level: "API Testing", badge: "Testing" }
    ]
  }
];

export const projectsList = [
  {
    id: "career-connect",
    title: "CareerConnect: Smart Employment Platform",
    tagline: "Smart Job Portal & Recruitment Management System",
    category: "Full Stack / Django",
    featured: true,
    technologies: ["Python", "Django", "HTML", "CSS", "SQLite / MySQL"],
    summary: "A smart employment platform designed to connect job seekers and employers. Job seekers can search and apply for jobs, while employers can post and manage vacancies. The platform supports role-based functionality for job seekers, HR/employers, and administrators.",
    features: [
      "Job search with filtering by role, location, and skills",
      "Interactive job application submissions with resume tracking",
      "Employer portal for posting, editing, and managing open vacancies",
      "Multi-tier role-based access control (Job Seeker, HR/Employer, Admin)",
      "Secure user authentication and profile management",
      "Automated job matching notifications and status updates",
      "Comprehensive Admin dashboard for platform moderation"
    ],
    architecture: "Django MVT Architecture with relational schema design for candidates, companies, job postings, and application pipelines.",
    github: "https://github.com/anushya-eswari/CareerConnect",
    liveDemo: "#",
    color: "from-emerald-500 to-teal-700"
  },
  {
    id: "hostel-management",
    title: "Hostel Management System",
    tagline: "End-to-End Student & Facility Management Platform",
    category: "Full Stack / Django",
    featured: true,
    technologies: ["Python", "Django", "MySQL"],
    summary: "A web-based hostel platform for managing student and hostel-related activities, streamlining communication between students, wardens, and administrative staff.",
    features: [
      "Student profile records and automated room allotment",
      "Room management, occupancy tracking, and capacity metrics",
      "Digital document management and student verification",
      "Online leave request workflow with warden approval mechanism",
      "Visitor registration and security log monitoring",
      "Room change request ticketing system",
      "Student feedback collection and issue tracking",
      "Digital payment fee receipts and transaction histories",
      "Dedicated multi-role dashboards for Wardens, Security, and Staff"
    ],
    architecture: "Django backend with normalized MySQL database design handling relational student records, room allocations, and role permissions.",
    github: "https://github.com/anushya-eswari/Hostel-Management-System",
    liveDemo: "#",
    color: "from-cyan-500 to-blue-700"
  }
];

export const aiExplorationTopics = [
  {
    title: "Large Language Models (LLMs)",
    description: "Understanding transformer architectures, context windows, tokenization, and integrating leading LLM APIs into practical software.",
    icon: "Brain",
    badge: "Foundations"
  },
  {
    title: "Prompt Engineering",
    description: "Crafting zero-shot, few-shot, and structured chain-of-thought prompts to achieve deterministic, reliable model outputs.",
    icon: "Terminal",
    badge: "Technique"
  },
  {
    title: "Generative AI",
    description: "Exploring text generation, semantic reasoning, multimodal models, and building contextual developer tools.",
    icon: "Sparkles",
    badge: "GenAI"
  },
  {
    title: "Retrieval-Augmented Generation (RAG)",
    description: "Building knowledge-grounded systems using document chunking, embeddings, vector databases, and similarity retrieval.",
    icon: "Layers",
    badge: "Architecture"
  },
  {
    title: "AI Agents",
    description: "Designing autonomous agentic loops with tool calling, memory management, planning, and goal decomposition.",
    icon: "Bot",
    badge: "Autonomous"
  },
  {
    title: "LangChain & LangGraph",
    description: "Building composable LLM chains, retrieval pipelines, and stateful multi-agent graphs with conditional branching.",
    icon: "Workflow",
    badge: "Orchestration"
  },
  {
    title: "AI-Powered Applications",
    description: "Connecting backend Python/Django and React systems with AI endpoints to create user-friendly intelligent tools.",
    icon: "AppWindow",
    badge: "Integration"
  },
  {
    title: "Prompt & Response Evaluation",
    description: "Exploring metrics for evaluating hallucination, factual consistency, latency, and response relevance in AI solutions.",
    icon: "CheckCircle2",
    badge: "Evaluation"
  }
];
