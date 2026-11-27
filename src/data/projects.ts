export type ProjectStatus = "Shipped" | "Live" | "Prototype" | "Concept";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectLinks {
  github: string | null;
  live: string | null;
}

export interface Project {
  slug: string;
  title: string;
  oneLiner: string; // Maximum 15 words
  category: string[];
  status: ProjectStatus;
  featured: boolean;
  year: string;
  role: string;
  techStack: string[];
  metrics: ProjectMetric[];
  cover: string;
  gallery: string[];
  demoVideo?: string | null;
  links: ProjectLinks;
  problem: string;
  solution: string;
  architecture: string[]; // Steps for visual workflow diagram
  challenges: string[]; // Maximum 3
  results: string[]; // Maximum 3
  learnings: string; // One sentence
}

export const projects: Project[] = [
  // 1. FEATURED: StockMind AI
  {
    slug: "stockmind-ai",
    title: "StockMind AI",
    oneLiner: "GenAI-powered stock intelligence platform that transforms market data into predictive insights and visual analytics.",
    category: ["GenAI", "Machine Learning", "Financial Technology", "Big Data"],
    status: "Prototype",
    featured: true,
    year: "2026",
    role: "AI Systems Architect & Lead Developer",
    techStack: ["Python", "FastAPI", "ChromaDB", "FinBERT", "LightGBM", "LangGraph", "Gemini API"],
    metrics: [
      { label: "Dataset Rows", value: "3.9M+" },
      { label: "Vector Search", value: "4,000 Articles" },
      { label: "Multi-Agent System", value: "5 Agents" },
    ],
    cover: "/projects/stockmind-ai/cover.webp",
    gallery: [
      "/projects/stockmind-ai/gallery-1.webp",
      "/projects/stockmind-ai/gallery-2.webp",
      "/projects/stockmind-ai/gallery-3.webp",
      "/projects/stockmind-ai/gallery-4.webp",
    ],
    demoVideo: "/projects/stockmind-ai/demo.mp4",
    links: {
      github: "https://github.com/anshpatoliya27/stock_mind",
      live: null,
    },
    problem:
      "Retail investors struggle with fragmented market feeds, unadjusted corporate actions, and complex unstructured news, leading to biased decisions and lack of interpretable price forecasting.",
    solution:
      "Engineered an institutional-grade hybrid AI platform orchestrating corporate action adjustment, LightGBM price return forecasting, FinBERT semantic news sentiment, and a 5-agent LangGraph analytical coordinator.",
    architecture: [
      "Query Ingestion: User submits natural language equity query into FastAPI endpoint.",
      "Vector Retrieval: ChromaDB retrieves top-k news embeddings using 384D ONNX-quantized vector representations.",
      "Sentiment Engine: FinBERT model extracts financial sentiment with Loughran-McDonald lexicon fallback.",
      "Quantitative Forecasting: Corporate action engine adjusts splits/bonuses and triggers LightGBM v2.0 return forecasts.",
      "Multi-Agent Orchestration: LangGraph coordinates 5 agents (Market Data, News, Forecast, Risk, Coordinator) in a typed state machine.",
      "Report & Chart Generation: Matplotlib engine generates authentic candlestick charts with predicted price overlays.",
    ],
    challenges: [
      "Mitigating lookahead bias and target leakage across 3.9M rows using 5-bar terminal purging.",
      "Synthesizing quantitative returns with non-stationary financial sentiment in real-time.",
      "Gracefully handling upstream exchange API downtime with an automated staleness state machine.",
    ],
    results: [
      "1.0829% MAE achieved on 1-day LightGBM forward price return validation.",
      "Indexed 4,000 deduplicated financial articles with sub-100ms vector retrieval.",
      "Automated corporate action engine scaling historical splits and bonuses across 3,063 tickers.",
    ],
    learnings:
      "Combining regularized machine learning regressors with RAG-based multi-agent coordination delivers far higher analytical explainability than opaque monolithic foundation models.",
  },

  // 2. FEATURED: Vision Control
  {
    slug: "vision-control",
    title: "Vision Control",
    oneLiner: "Real-time computer vision system that transforms hand gestures into touchless Windows desktop controls.",
    category: ["Computer Vision", "Human-Computer Interaction", "Artificial Intelligence"],
    status: "Shipped",
    featured: true,
    year: "2025",
    role: "Sole Computer Vision Engineer",
    techStack: ["Python", "OpenCV", "MediaPipe", "NumPy", "PyAutoGUI", "Pycaw", "CustomTkinter"],
    metrics: [
      { label: "Interaction Latency", value: "<15ms" },
      { label: "Tested Desktop Controls", value: "4 Actions" },
      { label: "Hand Landmarks", value: "21 Points 3D" },
    ],
    cover: "/projects/vision-control/cover.webp",
    gallery: [
      "/projects/vision-control/gallery-1.webp",
    ],
    demoVideo: "/projects/vision-control/demo.mp4",
    links: {
      github: null,
      live: null,
    },
    problem:
      "Physical mice and keyboards restrict accessibility, create repetitive strain, and prevent hands-free desktop interaction in sterile or presenting environments.",
    solution:
      "Built a high-performance Windows vision engine tracking 21 3D hand landmarks via MediaPipe and OpenCV, translating natural hand gestures into cursor movement, clicks, scrolling, and volume adjustment.",
    architecture: [
      "Video Stream Capture: Webcam streams live frames at 30+ FPS via OpenCV DirectShow video backend.",
      "Preprocessing Pipeline: Normalizes RGB color space and applies horizontal mirror imaging.",
      "Landmark Extraction: MediaPipe Hand Landmarker extracts 21 normalized 3D skeletal landmark coordinates.",
      "Geometric Classification: Vector math computes Euclidean distances, finger curls, and palm orientation.",
      "State Machine & Safety: Validates 1.5s palm activation gate, applies One-Euro smoothing, and checks corner E-stops.",
      "OS Actuation: Dispatches mouse commands via PyAutoGUI and master volume via Windows Core Audio (Pycaw).",
    ],
    challenges: [
      "Eliminating cursor jitter during pointing gestures without introducing perceptual lag.",
      "Preventing accidental click triggers while moving across high-resolution displays.",
      "Implementing instant safety shutdowns through screen corner detection and physical keys.",
    ],
    results: [
      "Sub-15ms perception-to-actuation latency running at 68-79 FPS.",
      "4 verified desktop controls: cursor pointing, 4-finger click, 2/3-finger scroll, and volume span.",
      "Robust activation gate preventing unintended trigger actions during normal camera exposure.",
    ],
    learnings:
      "Pairing deterministic geometric heuristics with One-Euro temporal filtering produces more predictable and responsive human-computer interaction than raw neural classification alone.",
  },

  // 3. FEATURED: ResolveX
  {
    slug: "resolvex",
    title: "ResolveX",
    oneLiner: "AI complaint classification and resolution engine with sub-1.2s LLM recommendation generation.",
    category: ["GenAI", "Machine Learning", "Full-Stack"],
    status: "Shipped",
    featured: true,
    year: "2026",
    role: "Team Leader & AI Architect",
    techStack: ["React", "Flask", "PostgreSQL", "Groq API", "Gemini AI", "Tailwind CSS"],
    metrics: [
      { label: "Generation Latency", value: "<1.2s" },
      { label: "Hackathon Sprint", value: "36 Hours" },
      { label: "Audit Logging", value: "100%" },
    ],
    cover: "/projects/resolvex/cover.webp",
    gallery: [
      "/projects/resolvex/gallery-1.webp",
      "/projects/resolvex/gallery-2.webp",
    ],
    demoVideo: "/projects/resolvex/demo.mp4",
    links: {
      github: "https://github.com/HetLimbani-learnerboy/ResolveX",
      live: null,
    },
    problem:
      "Customer support grievance desks face overwhelming backlogs of unstructured complaints, resulting in slow resolution times, misrouted tickets, and delayed customer feedback.",
    solution:
      "Engineered a full-stack AI platform that triages incoming complaints with NLP classification, predicts urgency, and synthesizes policy-grounded resolution drafts via Groq and Gemini AI.",
    architecture: [
      "Ticket Submission: User submits grievance ticket and supporting documents through responsive React client.",
      "API Gateway: Flask API gateway preprocesses submission text and triggers ML categorization.",
      "Semantic Triage: NLP classification layer evaluates semantic category, priority score, and routing destination.",
      "Fast LLM Synthesis: Groq LLaMA inference engine synthesizes tailored resolution recommendation in <1.2s.",
      "Persistence & Audit: PostgreSQL commits ticket lifecycle history, role-based audit logs, and agent resolutions.",
    ],
    challenges: [
      "Classifying ambiguous multi-issue complaints under strict 36-hour hackathon deadlines.",
      "Optimizing LLM token latency to deliver near-instant resolution recommendations.",
      "Designing a multi-tier database schema supporting Customer, Agent, Manager, and QA roles.",
    ],
    results: [
      "Successfully delivered working platform in 36-hour Tark Shaastra Hackathon at LDCE.",
      "Sub-1.2s average resolution generation latency achieved via Groq API integration.",
      "Complete normalized PostgreSQL schema with 100% audit trail compliance.",
    ],
    learnings:
      "Coupling local statistical classifiers for triage with ultra-fast LLMs for text synthesis creates the optimal cost-speed trade-off for enterprise operations.",
  },

  // 4. MORE PROJECTS: PaperTradex
  {
    slug: "papertradex",
    title: "PaperTradex",
    oneLiner: "Simulated Indian equity trading platform providing real-time order matching and portfolio analytics.",
    category: ["Fintech", "Full-Stack", "Web Development"],
    status: "Live",
    featured: false,
    year: "2024",
    role: "Full-Stack Product Developer",
    techStack: ["React", "Django", "Python", "Redis", "PostgreSQL", "Tailwind CSS"],
    metrics: [
      { label: "Live Domain", value: "papertradex.online" },
      { label: "Market Indices", value: "NIFTY & SENSEX" },
      { label: "Risk Capital", value: "₹0 (Simulated)" },
    ],
    cover: "/projects/papertradex/cover.webp",
    gallery: [
      "/projects/papertradex/gallery-1.webp",
      "/projects/papertradex/gallery-2.webp",
    ],
    demoVideo: null,
    links: {
      github: "https://github.com/anshpatoliya27/PaperTradex_App",
      live: "https://papertradex.online",
    },
    problem:
      "Retail market participants and new traders lack realistic, zero-risk environments to test trading strategies against live Indian equity market movements.",
    solution:
      "Built a production web application with real-time market data, simulated limit and market order execution, dynamic portfolio margin tracking, and transaction history.",
    architecture: [
      "Cockpit Interface: React client displays live market prices, indices, and candlestick charts.",
      "Order Management: Django REST backend processes order placement and verifies margin balances.",
      "In-Memory Cache: Redis caching layer handles high-throughput market price streams and ticker lookups.",
      "Relational Storage: PostgreSQL records trade executions, open positions, and historical performance.",
    ],
    challenges: [
      "Calculating real-time PnL and margin requirements across concurrent open positions.",
      "Maintaining low-latency market ticker updates across client connections.",
      "Deploying high-availability infrastructure on a custom domain.",
    ],
    results: [
      "Live deployment in production at papertradex.online.",
      "Simulated order matching engine supporting Indian market equities.",
      "Comprehensive portfolio tracking cockpit with transaction audit history.",
    ],
    learnings:
      "Managing financial transactions requires strict atomic database operations and deterministic balance validation at every lifecycle step.",
  },

  // 5. MORE PROJECTS: Qrunch
  {
    slug: "qrunch",
    title: "Qrunch",
    oneLiner: "AI-powered digital menu generator transforming restaurant dining experiences in under 60 seconds.",
    category: ["GenAI", "Full-Stack", "SaaS"],
    status: "Live",
    featured: false,
    year: "2025",
    role: "Full-Stack & Product Engineer",
    techStack: ["React", "JavaScript", "Supabase", "Gemini API", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Setup Time", value: "<60s" },
      { label: "Live Production", value: "qrunch.in" },
      { label: "Menu Translations", value: "Multi-lingual" },
    ],
    cover: "/projects/qrunch/cover.webp",
    gallery: [
      "/projects/qrunch/gallery-1.webp",
      "/projects/qrunch/gallery-2.webp",
      "/projects/qrunch/gallery-3.webp",
    ],
    demoVideo: null,
    links: {
      github: null,
      live: "https://qrunch.in",
    },
    problem:
      "Independent restaurant and cafe owners lose revenue due to slow paper menu updates, expensive reprint cycles, and lack of multilingual digital menus.",
    solution:
      "Created an independent SaaS platform that converts raw restaurant menu text into mobile-responsive, translated QR code menus with instant real-time updates.",
    architecture: [
      "Merchant Intake: Restaurant owner inputs dish names, prices, and descriptions into web portal.",
      "AI Classification: Google Gemini AI categorizes cuisine, tags dietary preferences, and handles translations.",
      "Database Layer: Supabase stores restaurant catalogs, images, and real-time menu availability.",
      "Edge Delivery: Vercel CDN delivers mobile-optimized digital menus to diners scanning dynamic QR codes.",
    ],
    challenges: [
      "Formatting unstructured raw menu imports into consistent culinary item schemas.",
      "Ensuring mobile web performance on low-bandwidth restaurant Wi-Fi networks.",
      "Generating dynamic print-ready QR codes linked to live Supabase records.",
    ],
    results: [
      "Successfully launched live in production at qrunch.in.",
      "Under 60 seconds required to generate and deploy a digital restaurant menu.",
      "Automated multilingual menu translation and dietary categorization via Gemini AI.",
    ],
    learnings:
      "Consumer software adoption depends on reducing friction to under one minute with zero required training for non-technical business owners.",
  },

  // 6. MORE PROJECTS: SmartCommerceAI
  {
    slug: "smartcommerce-ai",
    title: "SmartCommerceAI",
    oneLiner: "Dynamic e-commerce pricing and behavioral personalization engine developed for DA-IICT hackathon.",
    category: ["Machine Learning", "Full-Stack", "E-Commerce"],
    status: "Prototype",
    featured: false,
    year: "2026",
    role: "Full-Stack & ML Developer",
    techStack: ["Python", "FastAPI", "React", "Scikit-Learn", "PostgreSQL", "Tailwind CSS"],
    metrics: [
      { label: "Competition", value: "DA-IICT '26" },
      { label: "Pricing Strategy", value: "Dynamic ML" },
      { label: "Signals", value: "Real-Time" },
    ],
    cover: "/projects/smartcommerce-ai/cover.webp",
    gallery: [
      "/projects/smartcommerce-ai/gallery-1.webp",
      "/projects/smartcommerce-ai/gallery-2.webp",
      "/projects/smartcommerce-ai/gallery-3.webp",
    ],
    demoVideo: null,
    links: {
      github: "https://github.com/anshpatoliya27/SmartCommerceAI",
      live: null,
    },
    problem:
      "Static retail pricing fails to capture demand surges, competitor movements, and customer price sensitivity, leading to suboptimal margin realization.",
    solution:
      "Engineered an automated dynamic pricing and personalization platform for the DA-IICT Tic Tech Toe Hackathon, adjusting SKU prices based on real-time market signals.",
    architecture: [
      "Telemetry Stream: Store frontend captures user clickstream, cart abandonments, and purchase events.",
      "Elasticity Modeling: FastAPI server computes price elasticity scores using behavioral feature vectors.",
      "Margin Optimization: ML pricing engine balances margin constraints against competitor price feeds.",
      "Analytics Dashboard: Dashboard visualizes pricing elasticity curves, revenue uplift, and customer segments.",
    ],
    challenges: [
      "Designing pricing optimization models that prevent destructive price oscillations.",
      "Processing high-frequency behavioral telemetry streams with minimal latency.",
      "Balancing revenue maximization against customer churn thresholds.",
    ],
    results: [
      "Engineered for Tic Tech Toe '26 Hackathon at DA-IICT Gandhinagar.",
      "Multi-variable dynamic pricing simulator responding to competitor and demand shifts.",
      "Modular full-stack prototype with administrative analytics dashboard.",
    ],
    learnings:
      "Dynamic pricing systems require hard business rule bounds around ML models to protect merchant gross margins.",
  },

  // 7. MORE PROJECTS: RiseLoop
  {
    slug: "riseloop",
    title: "RiseLoop",
    oneLiner: "Habit tracker featuring single-tap daily check-ins, 7-day performance trends, and social accountability.",
    category: ["Full-Stack", "SaaS", "Web Development"],
    status: "Live",
    featured: false,
    year: "2025",
    role: "Full-Stack Product Engineer",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    metrics: [
      { label: "Live Domain", value: "riseloop.site" },
      { label: "Analytics", value: "7-Day Trend" },
      { label: "Core Flows", value: "Habits & Social" },
    ],
    cover: "/projects/riseloop/cover.webp",
    gallery: [
      "/projects/riseloop/gallery-1.webp",
      "/projects/riseloop/gallery-2.webp",
      "/projects/riseloop/gallery-3.webp",
    ],
    demoVideo: null,
    links: {
      github: null,
      live: "https://riseloop.site",
    },
    problem:
      "Traditional habit trackers feel tedious and isolated, causing users to abandon daily routines within the first two weeks due to high logging friction.",
    solution:
      "Built a fast, distraction-free habit tracking platform with single-tap task completion, 7-day performance trend visualizations, and a social feed for peer accountability.",
    architecture: [
      "Daily Check-In UI: Next.js client renders instant-response habit toggles and streak counters.",
      "Analytics Engine: Aggregates rolling 7-day completion rates into visual performance trend charts.",
      "Task & Routine Store: PostgreSQL models recurring schedules, task priorities, and streak history.",
      "Social Feed: Real-time activity stream sharing milestone completions across connected profiles.",
    ],
    challenges: [
      "Designing timezone-safe streak calculation so daily rollovers stay accurate across user locales.",
      "Keeping the check-in interaction under a single tap to minimize daily user friction.",
    ],
    results: [
      "Deployed live in production on custom domain riseloop.site.",
      "Unified habit check-ins, task management, 7-day trend analytics, and social feed.",
    ],
    learnings:
      "Reducing daily logging to one tap while surfacing immediate 7-day visual momentum drives consistent habit retention.",
  },

  // 8. MORE PROJECTS: Fruit Freshness AI
  {
    slug: "fruit-freshness-ai",
    title: "Fruit Freshness Classification AI",
    oneLiner: "Deep learning CNN pipeline classifying fruit quality and freshness with 95% validation accuracy.",
    category: ["Computer Vision", "Deep Learning", "Machine Learning"],
    status: "Prototype",
    featured: false,
    year: "2024",
    role: "Sole ML Engineer & Developer",
    techStack: ["Python", "TensorFlow", "Keras", "OpenCV", "Flask", "NumPy"],
    metrics: [
      { label: "Val Accuracy", value: "~95%" },
      { label: "Training Accuracy", value: "~89%" },
      { label: "Model Architecture", value: "Deep CNN" },
    ],
    cover: "/projects/fruit-freshness-ai/cover.webp",
    gallery: [
      "/projects/fruit-freshness-ai/gallery-1.webp",
    ],
    demoVideo: null,
    links: {
      github: null,
      live: null,
    },
    problem:
      "Manual quality inspection in agricultural supply chains and retail markets is labor-intensive, subjective, and prone to high rates of perishable produce wastage.",
    solution:
      "Engineered an automated visual inspection pipeline that preprocesses fruit imagery, runs inference through a deep multi-class CNN, and outputs freshness grading via API.",
    architecture: [
      "Data Augmentation: Ingestion pipeline applies rotation, zoom, and shear transformations.",
      "Convolutional Network: Deep CNN extracts hierarchical spatial patterns with Conv2D and MaxPooling.",
      "Model Serialization: Checkpointed weights exported in optimized .keras format for deployment.",
      "API Inference: Flask REST API receives image uploads and returns real-time freshness grades.",
    ],
    challenges: [
      "Preventing overfitting on background lighting and surface reflections.",
      "Optimizing image resizing and normalization for rapid inference without losing critical defect details.",
    ],
    results: [
      "~95% validation accuracy achieved on categorized fruit datasets.",
      "~89% training accuracy with clean generalization across test splits.",
      "Exported reusable serialized model callable over standard HTTP endpoints.",
    ],
    learnings:
      "Systematic data augmentation and progressive regularization are critical when training computer vision models on variable agricultural imagery.",
  },
];

// Helper functions for easy consumption across components and pages
export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getMoreProjects(): Project[] {
  return projects.filter((p) => !p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): Project {
  const currentIndex = projects.findIndex((p) => p.slug === currentSlug);
  if (currentIndex === -1 || currentIndex === projects.length - 1) {
    return projects[0];
  }
  return projects[currentIndex + 1];
}
