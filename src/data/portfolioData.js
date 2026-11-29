export const personalInfo = {
  name: "Aryan H V",
  initials: "AHV",
  headline: "Building Digital Experiences.",
  subtitle: "Developer | Technology Enthusiast | Creative Thinker | Editor | Vibe Coder",
  identities: [
    { title: "Developer", color: "text-zinc-300" },
    { title: "Technology Enthusiast", color: "text-zinc-300" },
    { title: "Creative Thinker", color: "text-zinc-300" },
    { title: "Editor", color: "text-zinc-300" },
    { title: "Vibe Coder", color: "text-zinc-300" },
  ],
  aboutShort: "I am a developer and creative technologist driven by the pursuit of futuristic digital experiences, blending engineering rigor with video editing, vibe coding, and immersive interactive design.",
  aboutLong: [
    "Hello! I'm Aryan H V, a passionate developer, technology enthusiast, creative thinker, video editor, and vibe coder obsessed with crafting fluid, high-performance web applications, intelligent systems, and immersive digital media.",
    "My development journey commenced in 2025, driven by a deep curiosity at the crossroads of modern frontend architectures, artificial intelligence, video production, and computational efficiency. Whether engineering responsive interfaces with React and Tailwind, exploring vibe coding and AI agent integration, or architecting workflows in Python and C, I strive for clean architecture and breathtaking user experiences.",
    "I believe great software is not just functional—it is an art form that should inspire, empower, and feel seamlessly alive."
  ],
  status: "BUILDING THE FUTURE // Exploring Technology, AI & Innovation",
  location: "Global / Remote",
  email: "aryanhv653@gmail.com",
  github: "https://github.com/Aryanhv-653",
  linkedin: "https://linkedin.com",
  instagram: "https://www.instagram.com/aryan_.gowda/",
  instagramUsername: "aryan_.gowda",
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
    name: "HTML",
    category: "Frontend Core",
    icon: "FileCode",
    tag: "Semantic Web",
    description: "Accessible, semantic DOM hierarchy, modern SEO-first markup, and standards-compliant document modeling.",
    color: "#f97316",
    highlights: ["Semantic Elements", "Web Accessibility (a11y)", "SEO Best Practices", "Rich Media Integration"]
  },
  {
    id: "css",
    name: "CSS",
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
    id: 2,
    title: "Deepfake Awareness & Detection System",
    category: "AI & ML",
    shortDescription: "An intelligent multimedia forensics system identifying synthetic media, audio spoofing, and visual face-swap manipulation using neural pattern analysis.",
    tech: ["Python", "Machine Learning", "OpenCV", "TensorFlow", "React"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "./demos/deepfake-detection/index.html",
    githubPagesUrl: "https://aryanhv-653.github.io/aryan-portfolio/demos/deepfake-detection/index.html",
    githubRepoUrl: "https://github.com/Aryanhv-653/deepfake-detection-system",
    featured: true,
    deploymentStatus: "Interactive Telemetry Engine Ready",
    highlights: "Multi-frame artifact frequency analysis, landmark inconsistency detection, real-time confidence scores.",
    problemStatement: "The rapid proliferation of generative adversarial networks (GANs) and diffusion models has made ultra-realistic face swapping and synthetic voice cloning accessible to bad actors, undermining digital trust and media integrity.",
    projectObjectives: [
      "Engineer real-time facial landmark motion inconsistency detection across multi-frame sequences.",
      "Implement 2D Fast Fourier Transform (2D-FFT) to detect high-frequency spectral artifacts from generative upsampling.",
      "Analyze voice mel-spectrograms for phase cancellations and synthetic neural vocoder irregularities.",
      "Provide transparent forensic confidence metrics with explainable visual telemetry overlays."
    ],
    architectureOverview: "Two-stage neural forensic pipeline: video frames pass through OpenCV landmark triangulation and MediaPipe face mesh geometry, followed by frequency-domain spectral analysis and CNN temporal anomaly evaluation.",
    installationInstructions: [
      "git clone https://github.com/Aryanhv-653/deepfake-detection-system.git",
      "cd deepfake-detection-system && pip install -r requirements.txt",
      "python -m venv venv && source venv/bin/activate",
      "python app.py --port 5000"
    ],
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
    demoUrl: "./demos/neurosphere-ai/index.html",
    githubPagesUrl: "https://aryanhv-653.github.io/aryan-portfolio/demos/neurosphere-ai/index.html",
    githubRepoUrl: "https://github.com/Aryanhv-653/neurosphere-ai",
    featured: true,
    deploymentStatus: "Interactive Telemetry Engine Ready",
    highlights: "Sub-50ms latency, multi-agent visual graph, dark cyber aesthetic.",
    problemStatement: "Modern multi-agent architectures lack unified, real-time observability into decentralized reasoning paths, token generation velocity, and inter-agent task delegation graphs.",
    projectObjectives: [
      "Construct an interactive Directed Acyclic Graph (DAG) visualizer representing agent reasoning states.",
      "Stream token generation velocity metrics over low-latency duplex WebSockets.",
      "Implement state branching and memory tree rollback capabilities for hallucination mitigation.",
      "Provide an intuitive command-center HUD for autonomous LLM agent fleet control."
    ],
    architectureOverview: "React 19 interactive HUD layer communicating over asynchronous WebSockets to a FastAPI multi-agent reasoning orchestrator backed by FAISS vector embeddings.",
    installationInstructions: [
      "git clone https://github.com/Aryanhv-653/neurosphere-ai.git",
      "cd neurosphere-ai && npm install",
      "npm run dev -- --port 3000"
    ],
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
    demoUrl: "./demos/apex-core/index.html",
    githubPagesUrl: "https://aryanhv-653.github.io/aryan-portfolio/demos/apex-core/index.html",
    githubRepoUrl: "https://github.com/Aryanhv-653/apex-core-monitor",
    featured: false,
    deploymentStatus: "Interactive Telemetry Engine Ready",
    highlights: "Direct memory mapping, process lifecycle telemetry, zero runtime memory leaks.",
    problemStatement: "High-level operating system diagnostic tools introduce significant CPU overhead and garbage collection pauses, preventing deterministic kernel profiling in resource-constrained environments.",
    projectObjectives: [
      "Develop an ISO C daemon utilizing direct /proc and /sys kernel interface memory mappings.",
      "Map virtual memory page arenas and quantify heap fragmentation with microsecond sampling frequency.",
      "Provide lightweight JSON telemetry endpoints without heap allocation overhead during sampling.",
      "Offer interactive process lifecycle management (PID inspection and graceful task termination)."
    ],
    architectureOverview: "Low-overhead POSIX C diagnostic daemon exposing microsecond-sampled kernel statistics to a reactive web telemetry console over high-speed REST and IPC channels.",
    installationInstructions: [
      "git clone https://github.com/Aryanhv-653/apex-core-monitor.git",
      "cd apex-core-monitor && make release",
      "./bin/apex_daemon --port 8080",
      "open http://localhost:8080 in browser"
    ],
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
    tech: ["JavaScript ES6+", "After Effects", "Premiere Pro", "GSAP", "CSS"],
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "./demos/vortex-motion/index.html",
    githubPagesUrl: "https://aryanhv-653.github.io/aryan-portfolio/demos/vortex-motion/index.html",
    githubRepoUrl: "https://github.com/Aryanhv-653/vortex-motion-studio",
    featured: true,
    deploymentStatus: "Interactive Telemetry Engine Ready",
    highlights: "60 FPS GPU-accelerated motion graphics, synchronized typography and sound design.",
    problemStatement: "Bridging the gap between professional video post-production (After Effects, Premiere Pro) and interactive web experiences requires optimized GPU timeline rendering and zero-latency kinetic typography.",
    projectObjectives: [
      "Build a GPU-accelerated canvas compositor capable of real-time post-processing shader filters.",
      "Implement an interactive multi-track timeline scrubber with synchronized timecode and audio stems.",
      "Blend cinematic color grading LUTs (Cyberpunk Neon, High-Contrast Noir) with kinetic web typography.",
      "Integrate Adobe After Effects motion curve logic into web browser keyframe interpolation."
    ],
    architectureOverview: "HTML5 Canvas rendering engine combined with GSAP timeline scrubbers and custom CSS/WebGL shader filters for 60 FPS multimedia playback.",
    installationInstructions: [
      "git clone https://github.com/Aryanhv-653/vortex-motion-studio.git",
      "cd vortex-motion-studio && npm install",
      "npm run dev"
    ],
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
    tech: ["React", "JavaScript", "Node.js", "WebSockets", "CSS"],
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "./demos/hyperlink-collab/index.html",
    githubPagesUrl: "https://aryanhv-653.github.io/aryan-portfolio/demos/hyperlink-collab/index.html",
    githubRepoUrl: "https://github.com/Aryanhv-653/hyperlink-collab",
    featured: false,
    deploymentStatus: "Interactive Telemetry Engine Ready",
    highlights: "Conflict-free replicated data types (CRDT), seamless room discovery.",
    problemStatement: "Distributed creative teams require conflict-free real-time whiteboard collaboration without central coordinator latency or data loss during network partitions.",
    projectObjectives: [
      "Implement Conflict-Free Replicated Data Types (CRDTs) for deterministic state convergence across peers.",
      "Enable peer-to-peer WebRTC data channels for sub-30ms cursor tracking and drawing synchronization.",
      "Provide end-to-end cryptographic room isolation and dynamic peer mesh discovery.",
      "Support vector drawing primitives, shape manipulation, and live collaborator presence indicators."
    ],
    architectureOverview: "Decentralized state engine utilizing Yjs CRDTs synchronized over WebRTC data channels with WebSocket fallback signalling.",
    installationInstructions: [
      "git clone https://github.com/Aryanhv-653/hyperlink-collab.git",
      "cd hyperlink-collab && npm install",
      "npm run dev"
    ],
    features: [
      "Real-time synchronized cursor presence for connected collaborators",
      "Conflict-free shared whiteboard and text scratchpad",
      "P2P WebRTC data channels for low-latency state replication",
      "End-to-end encrypted room key negotiation"
    ],
    implementationDetails: "Constructed using React state primitives synchronized over WebSockets with optimistic UI updates and server-side validation."
  }
];

// Experience timeline strictly in chronological progression from 2025 to 2026
export const experienceTimeline = [
  {
    id: 1,
    year: "2025",
    title: "Artificial Intelligence & Machine Learning",
    role: "Formal Education",
    category: "Education",
    description: "Exploring the foundations of Artificial Intelligence and Machine Learning, with a focus on intelligent algorithms, data-driven problem-solving, model development, and emerging AI technologies. Building practical knowledge by experimenting with machine learning techniques and developing intelligent solutions to real-world challenges.",
    points: [
      "Rigorous study of Data Structures, C Programming, Discrete Mathematics, and Computer Architecture.",
      "Comprehensive coursework on Artificial Intelligence, Neural Concepts, and Pattern Recognition.",
      "Collaborating on technical seminars and hands-on laboratory programming assignments."
    ],
    badge: "Academic"
  },
  {
    id: 2,
    year: "2026",
    title: "Creative Development, Video Editing & Vibe Coding",
    role: "Creative Tech & Development Journey",
    category: "Development Journey",
    description: "Fusing software engineering with motion graphics and rapid AI-augmented 'vibe coding' to build aesthetic, modern digital experiences.",
    points: [
      "Crafting interactive web animations with GSAP ScrollTrigger and Framer Motion spring physics.",
      "Producing dynamic motion designs and video edits using Adobe Premiere Pro and After Effects.",
      "Embracing modern vibe-coding workflows to prototype and iterate on interactive web products with speed."
    ],
    badge: "Creative Tech"
  },
  {
    id: 3,
    year: "2026",
    title: "Advanced Systems, AI & Modern Web Engineering",
    role: "Technical Learning & Engineering",
    category: "Technical Learning",
    description: "Deep dive into reactive frontend architectures, cognitive artificial intelligence models, and computational foundations in C and Python.",
    points: [
      "Mastering modern React component architecture, custom hooks, and state lifecycle management.",
      "Developing neural interfaces, computer vision experiments, and machine learning pipelines in Python.",
      "Practicing low-level computational algorithms, pointers, and memory architecture in C."
    ],
    badge: "Active Engineering"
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
