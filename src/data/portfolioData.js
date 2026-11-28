export const personalInfo = {
  name: "Aryan H V",
  initials: "AHV",
  headline: "Building Digital Experiences.",
  subtitle: "Developer | Technology Enthusiast | Creative Thinker | Editor | Vibe Coder",
  identities: [
    { title: "Developer", color: "text-cyan-400" },
    { title: "Technology Enthusiast", color: "text-violet-400" },
    { title: "Creative Thinker", color: "text-pink-400" },
    { title: "Editor", color: "text-amber-400" },
    { title: "Vibe Coder", color: "text-emerald-400" },
  ],
  aboutShort: "I am a developer and creative technologist driven by the pursuit of futuristic digital experiences, blending engineering rigor with video editing, vibe coding, and immersive interactive design.",
  aboutLong: [
    "Hello! I'm Aryan H V, a passionate developer, technology enthusiast, creative thinker, video editor, and vibe coder obsessed with crafting fluid, high-performance web applications, intelligent systems, and immersive digital media.",
    "My development journey commenced in 2025, driven by a deep curiosity at the crossroads of modern frontend architectures, artificial intelligence, video production, and computational efficiency. Whether engineering responsive interfaces with React and Tailwind, exploring vibe coding and AI agent integration, or architecting workflows in Python and C, I strive for clean architecture and breathtaking user experiences.",
    "I believe great software is not just functional—it is an art form that should inspire, empower, and feel seamlessly alive."
  ],
  status: "Available for innovative projects & collaborations",
  location: "Global / Remote",
  email: "aryanhv653@gmail.com",
  github: "https://github.com/Aryanhv-653",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
};

// Specifically requested skills with rich categorical breakdown (NO fake percentages!)
export const skillsData = [
  {
    id: "c-lang",
    name: "C Programming",
    category: "Systems & Core",
    icon: "Cpu",
    tag: "Low-Level Systems",
    description: "Memory management, pointers, data structures, low-latency algorithms, and computational foundations.",
    color: "#00f0ff",
    highlights: ["Memory Architecture", "Data Structures", "System Performance", "Algorithms"]
  },
  {
    id: "python",
    name: "Python",
    category: "AI & Scripting",
    icon: "Terminal",
    tag: "Data & Automation",
    description: "Backend architectures, algorithmic workflows, scientific computing, automation scripts, and rapid prototyping.",
    color: "#3b82f6",
    highlights: ["FastAPI / Flask", "Data Pipelines", "NumPy & Pandas", "Automation Scripting"]
  },
  {
    id: "html",
    name: "HTML5",
    category: "Frontend Core",
    icon: "FileCode",
    tag: "Semantic Web",
    description: "Accessible, semantic DOM hierarchy, modern SEO-first markup, and standards-compliant document modeling.",
    color: "#f97316",
    highlights: ["Semantic Elements", "Web Accessibility (a11y)", "SEO Best Practices", "Rich Media Integration"]
  },
  {
    id: "css",
    name: "CSS3 / Modern Styling",
    category: "Frontend Core",
    icon: "Palette",
    tag: "Styling & Responsive",
    description: "Advanced CSS Grid, Flexbox, custom design systems, keyframe animations, glassmorphism, and responsive layouts.",
    color: "#06b6d4",
    highlights: ["Tailwind CSS", "CSS Grid & Flexbox", "Keyframes & Shaders", "Fluid Typography"]
  },
  {
    id: "javascript",
    name: "JavaScript (ES6+)",
    category: "Frontend Core",
    icon: "Code",
    tag: "Modern Scripting",
    description: "Asynchronous programming, event loops, DOM performance, modern ESNext capabilities, and functional paradigms.",
    color: "#eab308",
    highlights: ["Async / Await", "Closures & Prototypes", "DOM Optimization", "ESNext Modular Patterns"]
  },
  {
    id: "react",
    name: "React.js",
    category: "Web Engineering",
    icon: "Atom",
    tag: "Reactive Interfaces",
    description: "Custom hooks, component modularity, state management, virtual DOM reconciliation, and modern Vite toolchains.",
    color: "#00f0ff",
    highlights: ["Hooks & Custom Hooks", "Component Architecture", "Vite Ecosystem", "Performance Optimization"]
  },
  {
    id: "ai",
    name: "Artificial Intelligence",
    category: "Intelligence & Data",
    icon: "Brain",
    tag: "Cognitive Tech",
    description: "Neural reasoning architectures, prompt engineering, agentic workflows, LLM integration, and cognitive computing.",
    color: "#8b5cf6",
    highlights: ["LLM Orchestration", "Agentic Workflows", "Vector Embeddings", "AI Product Integration"]
  },
  {
    id: "ml",
    name: "Machine Learning",
    category: "Intelligence & Data",
    icon: "Layers",
    tag: "Predictive Models",
    description: "Supervised and unsupervised learning concepts, regression, classification, model evaluation, and inference pipelines.",
    color: "#a855f7",
    highlights: ["Scikit-Learn", "Model Training & Eval", "Feature Engineering", "Data Preprocessing"]
  },
  {
    id: "uiux",
    name: "UI/UX Design",
    category: "Creative Dev",
    icon: "Sparkles",
    tag: "Visual Experience",
    description: "Futuristic interface concepts, wireframing, interactive prototyping, micro-interactions, and user-centric design systems.",
    color: "#ec4899",
    highlights: ["Figma Prototyping", "Micro-Interactions", "Design Systems", "Information Architecture"]
  }
];

export const projectsData = [
  {
    id: 1,
    title: "Aryan H V Portfolio // Quantum Web Experience",
    category: "Creative Dev",
    shortDescription: "Personal futuristic portfolio engineered with React, Vite, Tailwind CSS, Framer Motion, and GSAP. Features 3D tilt effects, interactive canvas constellations, and glassmorphic telemetry.",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "GSAP"],
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "https://aryanhv-653.github.io/my-portfolio/",
    githubPagesUrl: "https://aryanhv-653.github.io/my-portfolio/",
    githubRepoUrl: "https://github.com/Aryanhv-653/my-portfolio",
    featured: true,
    deploymentStatus: "Live on GitHub Pages",
    highlights: "Sub-second load time, zero runtime warnings, responsive across all mobile & desktop viewports.",
    features: [
      "Custom interactive canvas particle system with mouse avoidance",
      "GSAP ScrollTrigger parallax and scrubbed section transitions",
      "Framer Motion 3D tilt cards with specular light sheen",
      "Dynamic client-side contact form validation with celebratory confetti"
    ],
    implementationDetails: "Engineered from scratch using modern React 19 and Vite 8 with manual chunking for optimal delivery. Implements responsive CSS Grid, glassmorphism filters, and strict reduced-motion accessibility guidelines."
  },
  {
    id: 2,
    title: "Deepfake Awareness & Detection System",
    category: "AI & ML",
    shortDescription: "An intelligent multimedia forensics system identifying synthetic media, audio spoofing, and visual face-swap manipulation using neural pattern analysis.",
    tech: ["Python", "Machine Learning", "OpenCV", "TensorFlow", "React"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop",
    demoUrl: null, // Pending deployment URL from user
    githubPagesUrl: null, // Pending GitHub Pages URL from user
    githubRepoUrl: "https://github.com/Aryanhv-653/deepfake-detection-system",
    featured: true,
    deploymentStatus: "Active Research & Development",
    highlights: "Multi-frame artifact frequency analysis, landmark inconsistency detection, real-time confidence scores.",
    features: [
      "Facial landmark motion inconsistency analysis across video frames",
      "Fourier frequency analysis for generative blending artifact detection",
      "Visual spectrogram inspection for synthetic voice clone detection",
      "Interactive dashboard with visual confidence heatmap and metrics"
    ],
    implementationDetails: "Developed using Python computer vision pipelines and deep neural network models trained on standard benchmark datasets. Fronted by a modern reactive interface for real-time video upload and artifact telemetry."
  },
  {
    id: 3,
    title: "NeuroSphere AI Interface",
    category: "AI & ML",
    shortDescription: "A next-generation neural command center orchestrating autonomous AI agents with real-time telemetry and streaming visualizations.",
    tech: ["React", "Python", "Tailwind CSS", "Framer Motion", "WebSockets"],
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop",
    demoUrl: null, // Pending deployment URL from user
    githubPagesUrl: null, // Pending GitHub Pages URL from user
    githubRepoUrl: "https://github.com/Aryanhv-653/neurosphere-ai",
    featured: true,
    deploymentStatus: "Repository Configured (Pending Live URL)",
    highlights: "Sub-50ms latency, multi-agent visual graph, dark cyber aesthetic.",
    features: [
      "Real-time visual node graph showing multi-agent reasoning paths",
      "WebSocket streaming response decoder with token velocity metrics",
      "Custom state persistence and branch exploration mechanisms",
      "Futuristic HUD interface with cyberpunk telemetry gauges"
    ],
    implementationDetails: "Built on React and FastAPI backends, utilizing WebSockets for duplex event streaming and asynchronous Python task execution."
  },
  {
    id: 4,
    title: "Apex Core: Memory & Kernel Monitor",
    category: "Systems",
    shortDescription: "Low-overhead system diagnostic daemon and graphical terminal dashboard written in C and modern reactive web UI.",
    tech: ["C Programming", "React", "Tailwind CSS", "REST API", "JSON"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    demoUrl: null, // Pending deployment URL from user
    githubPagesUrl: null, // Pending GitHub Pages URL from user
    githubRepoUrl: "https://github.com/Aryanhv-653/apex-core-monitor",
    featured: false,
    deploymentStatus: "Repository Configured (Pending Live URL)",
    highlights: "Direct memory mapping, process lifecycle telemetry, zero runtime memory leaks.",
    features: [
      "Direct kernel statistics parsing with microsecond sampling frequency",
      "Virtual memory page breakdown and heap fragmentation visualizer",
      "Lightweight C daemon exposing REST/JSON telemetry endpoints",
      "Dark-themed glassmorphism browser telemetry console"
    ],
    implementationDetails: "Written in ISO C with POSIX compliance for low-latency diagnostic acquisition, connected to a React frontend dashboard."
  },
  {
    id: 5,
    title: "Vortex Motion & Video Studio",
    category: "Creative Dev",
    shortDescription: "High-impact visual editing showcase and interactive motion environment demonstrating video editing workflows, Premiere Pro, After Effects, and vibe coding.",
    tech: ["JavaScript ES6+", "After Effects", "Premiere Pro", "GSAP", "CSS3"],
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1000&auto=format&fit=crop",
    demoUrl: null, // Pending deployment URL from user
    githubPagesUrl: null, // Pending GitHub Pages URL from user
    githubRepoUrl: "https://github.com/Aryanhv-653/vortex-motion-studio",
    featured: true,
    deploymentStatus: "Creative Media Showcase (Pending Live URL)",
    highlights: "60 FPS GPU-accelerated motion graphics, synchronized typography and sound design.",
    features: [
      "Custom kinetic typography and video transition choreography",
      "Audio-reactive visual pulse and holographic color grading",
      "Integration of Adobe After Effects compositions with web video canvas",
      "Interactive timeline scrubber for frame-by-frame breakdown"
    ],
    implementationDetails: "Crafted by blending video editing techniques (Premiere Pro & After Effects) with web-based GSAP and CSS transforms for seamless multimedia storytelling."
  },
  {
    id: 6,
    title: "HyperLink: Realtime Collab Hub",
    category: "Web Apps",
    shortDescription: "Distributed collaborative canvas workspace enabling multi-user state synchronization and secure end-to-end messaging.",
    tech: ["React", "JavaScript", "Node.js", "WebSockets", "CSS3"],
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=1000&auto=format&fit=crop",
    demoUrl: null, // Pending deployment URL from user
    githubPagesUrl: null, // Pending GitHub Pages URL from user
    githubRepoUrl: "https://github.com/Aryanhv-653/hyperlink-collab",
    featured: false,
    deploymentStatus: "Repository Configured (Pending Live URL)",
    highlights: "Conflict-free replicated data types (CRDT), seamless room discovery.",
    features: [
      "Real-time synchronized cursor presence for connected collaborators",
      "Conflict-free shared whiteboard and text scratchpad",
      "P2P WebRTC data channels for low-latency state replication",
      "End-to-end encrypted room key negotiation"
    ],
    implementationDetails: "Constructed using React state primitives synchronized over WebSockets with optimistic UI updates and server-side validation."
  }
];

// Experience timeline strictly starting in 2025 as requested
export const experienceTimeline = [
  {
    id: 1,
    year: "2025 — Present",
    title: "Advanced Systems, AI & Modern Web Engineering",
    role: "Technical Learning & Engineering",
    category: "Technical Learning",
    description: "Deep dive into reactive frontend architectures, cognitive artificial intelligence models, and computational foundations in C and Python.",
    points: [
      "Mastering modern React component architecture, custom hooks, and state lifecycle management.",
      "Developing neural interfaces, computer vision experiments, and machine learning pipelines in Python.",
      "Practicing low-level computational algorithms, pointers, and memory architecture in C."
    ],
    badge: "Active Focus"
  },
  {
    id: 2,
    year: "2025 — Present",
    title: "Creative Development, Video Editing & Vibe Coding",
    role: "Creative Tech & Development Journey",
    category: "Development Journey",
    description: "Fusing software engineering with motion graphics and rapid AI-augmented 'vibe coding' to build aesthetic, modern digital experiences.",
    points: [
      "Crafting interactive web animations with GSAP ScrollTrigger and Framer Motion spring physics.",
      "Producing dynamic motion designs and video edits using Adobe Premiere Pro and After Effects.",
      "Embracing modern vibe-coding workflows to prototype and iterate on interactive web products with speed."
    ],
    badge: "Core Discipline"
  },
  {
    id: 3,
    year: "2025 — Present",
    title: "Computer Science & Engineering Foundations (AI & ML)",
    role: "Formal Education",
    category: "Education",
    description: "Undergraduate degree program in Artificial Intelligence and Machine Learning, mastering foundational computer science concepts.",
    points: [
      "Rigorous study of Data Structures, C Programming, Discrete Mathematics, and Computer Architecture.",
      "Comprehensive coursework on Artificial Intelligence, Neural Concepts, and Pattern Recognition.",
      "Collaborating on technical seminars and hands-on laboratory programming assignments."
    ],
    badge: "Academic"
  },
  {
    id: 4,
    year: "2025",
    title: "Inaugural Projects & Open-Source Beginnings",
    role: "Personal Achievements",
    category: "Personal Achievements",
    description: "Commenced public building, establishing GitHub profile (@Aryanhv-653), and engineering real-world projects from day one.",
    points: [
      "Architected and deployed premium futuristic developer portfolio utilizing React, Vite, and GitHub Pages.",
      "Researched and conceptualized Deepfake Awareness and Detection System architectures.",
      "Cultivated a disciplined daily routine of coding, video editing, problem-solving, and continuous growth."
    ],
    badge: "Origin 2025"
  }
];

export const interestsAndGoals = {
  interests: [
    {
      title: "Creative Development & Vibe Coding",
      description: "Pushing the frontiers of web motion, 3D graphics, rapid prototyping, and dynamic spatial UI.",
      icon: "CodeXml"
    },
    {
      title: "Intelligent Systems & AI",
      description: "Harnessing AI, machine learning, and predictive models to build thoughtful, cognitive software.",
      icon: "Cpu"
    },
    {
      title: "Video Editing & Motion Design",
      description: "Crafting cinematic video pacing, visual storytelling, and motion graphics with Premiere Pro & After Effects.",
      icon: "Sparkles"
    }
  ],
  goals: [
    {
      title: "Architect Scalable Digital Solutions",
      description: "Design systems that empower thousands of users with elegance, speed, and reliability.",
      icon: "Compass"
    },
    {
      title: "Harmonize Engineering & Media",
      description: "Eliminate the boundary between technical precision, video editing aesthetics, and immersive user experiences.",
      icon: "Zap"
    }
  ]
};
