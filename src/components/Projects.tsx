"use client";

import { useState } from "react";
import { FiGithub, FiExternalLink, FiCpu, FiLayers, FiActivity, FiBarChart2, FiAward, FiArrowRight, FiFileText } from "react-icons/fi";
import CaseStudyModal, { CaseStudyData } from "./CaseStudyModal";

const categories = ["All Projects", "AI & Machine Learning", "Full-Stack & SaaS", "Hackathons & Live"];

const projectsData: (CaseStudyData & { displayCategory: string; status: string; metricBadge: string; icon: any })[] = [
  {
    id: "resolvex",
    title: "ResolveX",
    subtitle: "AI Complaint Classification & Resolution Recommendation Engine",
    tagline: "Automated semantic triage, priority routing, and LLM resolution recommendations for high-volume customer complaints.",
    category: "AI / Hackathon",
    displayCategory: "Hackathons & Live",
    role: "Team Leader & AI Architect",
    date: "18–19 April 2026",
    status: "Hackathon Lead",
    metricBadge: "Tark Shaastra · Lakshya 2.0",
    icon: <FiAward size={18} className="text-zinc-300" />,
    problem:
      "Customer support and institutional grievance desks face overwhelming backlogs of unstructured complaints, resulting in slow resolution times, misdirected departments, and lack of actionable resolution drafts.",
    whyBuilt:
      "Developed during the 36-hour Tark Shaastra · Lakshya 2.0 Hackathon at LD Engineering College to prove that hybrid Machine Learning classifiers combined with modern fast-inference LLMs (Groq & Gemini) can automate complaint routing and resolution workflows end-to-end.",
    solution:
      "Built a full-stack AI web platform where incoming grievance reports are automatically processed via semantic NLP classifiers into specific categories and urgency levels, followed by context-aware resolution recommendation generation for support agents.",
    architecture: [
      "User/Agent React UI submission of unstructured complaint text & documents.",
      "Flask API gateway receiving requests, preprocessing text, and invoking ML classifier.",
      "NLP/ML classification layer assigning category, priority, and routing destination.",
      "Groq & Gemini AI LLM reasoning engine synthesizing policy-grounded resolution drafts.",
      "PostgreSQL database persisting grievance history, audit trails, and agent actions.",
    ],
    aiMlComponent:
      "Integrated machine learning classification pipelines for category/severity detection combined with Groq API (ultra-low latency LLaMA inference) and Google Gemini AI for contextual resolution synthesis and multi-lingual grievance understanding.",
    techStack: ["React", "Flask", "PostgreSQL", "Machine Learning", "Groq API", "Gemini AI", "Tailwind CSS"],
    contributions: [
      "Led the hackathon team across architecture, task distribution, and final technical presentation.",
      "Architected the Flask backend, API endpoints, and database relational schemas in PostgreSQL.",
      "Integrated and optimized Groq API and Gemini AI prompts for structured JSON resolution outputs.",
      "Ensured rapid end-to-end deployment within the 36-hour hackathon timeframe.",
    ],
    challenges: [
      "Handling ambiguous or multi-issue complaint submissions with clean categorization.",
      "Optimizing LLM token latency to ensure near-instant resolution generation for the hackathon live demo.",
      "Coordinating multi-member development under tight time constraints.",
    ],
    results: [
      "36-hour successful live demo at LD Engineering College",
      "<1.2s average resolution generation latency via Groq",
      "Robust PostgreSQL schema with full audit logging",
    ],
    learnings:
      "Demonstrated that combining classical ML for fast classification with modern LLMs for generative synthesis creates an optimal balance between cost, speed, and accuracy.",
    futureRoadmap: ["Multi-modal complaint attachments (photos/PDFs)", "Automated email dispatcher", "Agent feedback fine-tuning loop"],
    liveUrl: null,
    githubUrl: "https://github.com/anshpatoliya27",
  },
  {
    id: "fruit-freshness",
    title: "Fruit Freshness Classification AI",
    subtitle: "Deep Learning / Computer Vision Quality Assessment System",
    tagline: "Convolutional Neural Network (CNN) pipeline classifying fruit freshness levels with ~95% validation accuracy.",
    category: "Computer Vision",
    displayCategory: "AI & Machine Learning",
    role: "Sole ML Engineer & Developer",
    date: "2024",
    status: "Validated Model",
    metricBadge: "~95% Val Accuracy",
    icon: <FiCpu size={18} className="text-zinc-300" />,
    problem:
      "Manual quality inspection in agricultural supply chains and retail markets is labor-intensive, subjective, and prone to high rates of perishable produce wastage.",
    whyBuilt:
      "Built to gain deep hands-on mastery of Computer Vision fundamentals: data augmentation, CNN architectures, overfitting mitigation, transfer learning, model validation, and exporting production weights for API inference.",
    solution:
      "Engineered an automated visual inspection pipeline that takes fruit imagery, applies image preprocessing and normalization, runs inference through a trained multi-class CNN, and outputs the freshness grading via a Flask REST API.",
    architecture: [
      "Image ingestion and data augmentation pipeline (rotation, zoom, shear, rescale).",
      "Deep Convolutional Neural Network with Conv2D, MaxPooling, Dropout, and Dense layers.",
      "Trained model checkpointed and serialized as optimized .keras format.",
      "Flask REST API providing an endpoint (/predict) for image uploads.",
      "Responsive frontend client displaying visual freshness diagnostics and confidence score.",
    ],
    aiMlComponent:
      "Trained using TensorFlow and Keras on categorized fresh/rotten fruit datasets. Evaluated systematically with loss curves and confusion matrices, achieving ~89% training accuracy and ~95% validation accuracy.",
    techStack: ["Python", "TensorFlow", "Keras", "OpenCV", "Flask", "NumPy", "Matplotlib"],
    contributions: [
      "Organized and preprocessed comprehensive datasets of multiple fruit categories.",
      "Trained and hyperparameter-tuned the deep CNN model using Keras.",
      "Built the Flask backend integration to accept image uploads and run instant inference.",
      "Visualized training diagnostics (loss/accuracy curves, classification reports).",
    ],
    challenges: [
      "Preventing overfitting on background noise and non-fruit visual elements.",
      "Optimizing image resizing and normalization for rapid inference without losing critical defect details.",
    ],
    results: [
      "~95% Validation Accuracy achieved",
      "~89% Training Accuracy with clean generalization",
      "Exported reusable .keras model integrated with Flask API",
    ],
    learnings:
      "Deepened understanding of how computer vision models move from research environments to packaged models callable over standard HTTP endpoints.",
    futureRoadmap: ["Edge deployment with TensorFlow Lite on mobile", "Multi-fruit batch scanning", "Defect bounding-box localization"],
    liveUrl: null,
    githubUrl: "https://github.com/anshpatoliya27",
  },
  {
    id: "papertradex",
    title: "PaperTradex",
    subtitle: "Real-Time Simulated Financial Trading Platform",
    tagline: "Full-stack paper trading application for practicing risk-free equities trading with simulated market execution.",
    category: "Fintech / Full-Stack",
    displayCategory: "Full-Stack & SaaS",
    role: "Full-Stack Product Developer",
    date: "2024",
    status: "Live Product",
    metricBadge: "papertradex.online",
    icon: <FiActivity size={18} className="text-zinc-300" />,
    problem:
      "Aspiring market participants and students need a realistic, frictionless environment to test trading strategies without risking real financial capital.",
    whyBuilt:
      "Built as a complete, live consumer software product to master financial data structures, simulated order matching logic, portfolio calculation state, and production deployment.",
    solution:
      "Engineered an interactive paper trading platform with modern trading UI, portfolio tracking, order book execution simulation, and persistent user trading logs.",
    architecture: [
      "Frontend trading cockpit built with responsive React components and charting.",
      "Backend state management managing virtual cash balances and open/closed positions.",
      "Market simulation engine calculating real-time PnL, margin, and transaction history.",
      "Production deployment with custom domain (papertradex.online).",
    ],
    techStack: ["React", "JavaScript", "Node.js", "Express", "Tailwind CSS", "Vercel / Cloud"],
    contributions: [
      "Designed and developed the complete UI/UX and trading terminal interface.",
      "Implemented portfolio tracking, profit & loss calculation algorithms, and position sizing.",
      "Deployed and maintained the live production platform at papertradex.online.",
    ],
    challenges: [
      "Managing complex client-side financial state with rapid state updates.",
      "Designing an intuitive dashboard that balances technical depth with accessible UX.",
    ],
    results: [
      "Live deployed at papertradex.online",
      "Zero-latency virtual order execution engine",
      "Complete portfolio analytics & trade ledger",
    ],
    learnings:
      "Learned the critical difference between writing code and designing an engaging, high-reliability product experience.",
    futureRoadmap: ["Live WebSocket ticker stream integration", "Option trading simulation", "Leaderboard & community challenges"],
    liveUrl: "https://papertradex.online",
    githubUrl: "https://github.com/anshpatoliya27",
  },
  {
    id: "creatixo",
    title: "Creatixo",
    subtitle: "Full-Stack Marketing, Rewards & Commerce Platform",
    tagline: "Comprehensive MERN platform featuring Google Auth, voucher management, avatar systems, and shopping flows.",
    category: "Full-Stack Engineering",
    displayCategory: "Full-Stack & SaaS",
    role: "Full-Stack Developer",
    date: "2024",
    status: "Full-Stack Build",
    metricBadge: "MERN Stack",
    icon: <FiBarChart2 size={18} className="text-zinc-300" />,
    problem:
      "Modern digital marketing platforms require flexible voucher engines, personalized user profiles, and seamless checkout flows to drive consumer engagement.",
    whyBuilt:
      "Built to demonstrate end-to-end full-stack software engineering capability across authentication, database normalization, session handling, and rich React interfaces.",
    solution:
      "A feature-rich web platform with Google OAuth login, customized user profiles with avatar systems, a dynamic voucher redemption engine, and end-to-end shopping cart capabilities.",
    architecture: [
      "React + Vite frontend with Tailwind CSS and modular component architecture.",
      "Node.js & Express RESTful API with secure JWT and Google OAuth authentication.",
      "MongoDB database schemas for users, vouchers, cart items, and transactions.",
      "State management handling authentication, cart modifications, and profile updates.",
    ],
    techStack: ["React", "Vite", "Node.js", "Express.js", "MongoDB", "Google OAuth", "Tailwind CSS"],
    contributions: [
      "Engineered backend REST API endpoints with authentication middleware and data validation.",
      "Developed Google OAuth integration and JWT session management.",
      "Built the interactive voucher redemption and cart calculation logic.",
      "Designed responsive UI components with clean UX for profiles and avatars.",
    ],
    challenges: [
      "Handling concurrent cart modifications and voucher validity checks securely.",
      "Creating a smooth Google OAuth popup/redirect flow on modern browsers.",
    ],
    results: [
      "Full MERN stack application with secure authentication",
      "Dynamic voucher redemption and cart state pipeline",
      "Responsive, clean UI with custom avatar customization",
    ],
    learnings:
      "Solidified best practices in API security, database indexing in MongoDB, and frontend state synchronization.",
    futureRoadmap: ["Payment gateway integration", "Analytics admin dashboard", "Automated email coupon dispatcher"],
    liveUrl: null,
    githubUrl: "https://github.com/anshpatoliya27",
  },
  {
    id: "qrunch",
    title: "Qrunch",
    subtitle: "AI-Powered Digital QR Menu SaaS for Restaurants",
    tagline: "SaaS concept utilizing AI to transform static restaurant menus into structured, responsive QR-accessible digital experiences.",
    category: "AI SaaS / Product",
    displayCategory: "Full-Stack & SaaS",
    role: "Product Architect",
    date: "2025",
    status: "Product Concept",
    metricBadge: "AI SaaS Prototype",
    icon: <FiCpu size={18} className="text-zinc-300" />,
    problem:
      "Independent restaurants struggle with paper menu reprint costs, static pricing, lack of allergen filtering, and the tedious friction of manually creating digital menus.",
    whyBuilt:
      "Conceived as an entrepreneurial SaaS project to explore how AI-driven OCR and LLM structured extraction can solve an acute operational problem for small and medium dining businesses.",
    solution:
      "An automated SaaS platform where restaurant owners upload a photo or PDF of their printed menu, and AI parses items, categories, descriptions, and prices into a structured, customizable digital menu instantly shareable via generated QR codes.",
    architecture: [
      "Restaurant portal for uploading menu images and managing item availability.",
      "Vision/LLM extraction pipeline converting raw menu scans into structured JSON.",
      "Dynamic QR code generator linking directly to the restaurant's branded web menu.",
      "Mobile-optimized digital menu viewer with search, dietary filters, and allergen tags.",
    ],
    aiMlComponent:
      "Utilizes OCR preprocessing coupled with LLM JSON mode extraction to parse diverse font layouts, multi-column menus, and foreign language dishes into normalized schema objects.",
    techStack: ["Next.js", "React", "Node.js", "LLM APIs (Groq/Gemini)", "Tailwind CSS", "QR Code API"],
    contributions: [
      "Formulated the product concept, customer value proposition, and pricing model.",
      "Designed the AI menu extraction pipeline and prompt schema validation.",
      "Built the mobile-first customer menu viewing interface.",
    ],
    challenges: [
      "Handling low-resolution or handwritten menu images accurately.",
      "Designing a zero-friction onboarding flow so restaurant owners can launch in under 2 minutes.",
    ],
    results: [
      "Functional AI extraction pipeline prototype",
      "Instant structured QR generation workflow",
      "Validated SaaS product concept for hospitality tech",
    ],
    learnings:
      "Deepened perspective on B2B SaaS thinking: customer onboarding ease and reliability dictate product success.",
    futureRoadmap: ["Direct table ordering & POS integration", "Multi-language instant translation", "Dynamic demand pricing"],
    liveUrl: null,
    githubUrl: "https://github.com/anshpatoliya27",
  },
  {
    id: "riseloop",
    title: "RiseLoop",
    subtitle: "Habit Tracking & Daily Consistency Product",
    tagline: "Product experiment focused on habit formation, streak dynamics, and minimal friction tracking.",
    category: "Product / UX",
    displayCategory: "Hackathons & Live",
    role: "Product Developer",
    date: "2024",
    status: "Live Product",
    metricBadge: "riseloop.site",
    icon: <FiActivity size={18} className="text-zinc-300" />,
    problem:
      "Traditional habit trackers are bloated with complex forms and notifications, causing users to abandon their consistency tracking within 14 days.",
    whyBuilt:
      "Built as a product design experiment to explore micro-friction reduction, psychological feedback loops, and live product deployment at riseloop.site.",
    solution:
      "A fast, distraction-free habit formation web app featuring single-tap check-ins, visual streak momentum, and motivational feedback mechanisms.",
    architecture: [
      "Lightweight frontend built for instant load times and offline accessibility.",
      "Local and cloud persistence tracking daily habit completion state.",
      "Streak calculation engine with streak recovery grace periods.",
      "Deployed on custom domain riseloop.site with continuous optimization.",
    ],
    techStack: ["React", "JavaScript", "Tailwind CSS", "LocalStorage / Cloud", "Vercel"],
    contributions: [
      "Conceptualized the branding, visual identity, and product copy.",
      "Developed the responsive frontend and streak tracking algorithms.",
      "Deployed and monitored live usage on riseloop.site.",
    ],
    challenges: [
      "Designing UI that feels rewarding and satisfying without visual clutter.",
      "Ensuring seamless cross-device synchronization.",
    ],
    results: [
      "Live deployment at riseloop.site",
      "Sub-100ms interaction latency",
      "Successful live consumer product experiment",
    ],
    learnings:
      "Gained firsthand insights into user retention dynamics and how minimal design reduces friction in daily utility apps.",
    futureRoadmap: ["AI habit recommendations based on daily productivity", "Social accountability circles", "Progress analytics charts"],
    liveUrl: "https://riseloop.site",
    githubUrl: "https://github.com/anshpatoliya27",
  },
  {
    id: "sitepeak",
    title: "SitePeak",
    subtitle: "Web & AI Technology Solutions Initiative",
    tagline: "Entrepreneurial initiative exploring web development, AI automation, digital products, and client solutions.",
    category: "Entrepreneurship",
    displayCategory: "Hackathons & Live",
    role: "Founder & Lead Engineer",
    date: "2024 – Present",
    status: "Live Initiative",
    metricBadge: "sitepeak.in",
    icon: <FiLayers size={18} className="text-zinc-300" />,
    problem:
      "Small businesses and startups struggle to establish modern, high-performance web presences with integrated AI tools and search visibility.",
    whyBuilt:
      "Founded as an entrepreneurial vehicle to transition from building purely academic software to understanding what businesses and clients actually need, pay for, and value.",
    solution:
      "SitePeak delivers modern web engineering, AI workflow integrations, SEO optimization, and digital product consulting for businesses and brands.",
    architecture: [
      "Custom responsive web architectures tailored for maximum speed and conversion.",
      "SEO optimization, Google Search Console indexing, and structured metadata.",
      "AI automation consulting integrating customer chat and workflow scripts.",
      "Live portal hosted at sitepeak.in.",
    ],
    techStack: ["Next.js", "React", "Node.js", "SEO Analytics", "Cloud Platforms", "Tailwind CSS"],
    contributions: [
      "Architected the SitePeak brand identity, services, and live portal at sitepeak.in.",
      "Delivered client web projects including deployment, domain configuration, and Search Console setup.",
      "Researched and implemented AI-assisted development pipelines to accelerate client delivery.",
    ],
    challenges: [
      "Balancing technical perfection with fast client timelines and specific business requirements.",
      "Learning client communication, scoping requirements, and deployment maintenance.",
    ],
    results: [
      "Active live initiative at sitepeak.in",
      "Multiple client web platforms deployed and indexed",
      "Invaluable real-world lessons in customer needs vs code complexity",
    ],
    learnings:
      "Taught me the single most important lesson in engineering: Building software is easy; building something that solves a genuine human or business problem is where real value lies.",
    futureRoadmap: ["Pre-built AI SaaS templates for businesses", "Automated client onboarding pipeline", "Expanded agency offerings"],
    liveUrl: "https://sitepeak.in",
    githubUrl: null,
  },
  {
    id: "greenlab",
    title: "GreenLab Diamonds",
    subtitle: "Digital Product Experience for Lab-Grown Diamond Brand",
    tagline: "Modern luxury product presentation and web experience for a sustainable lab-grown diamond enterprise.",
    category: "Web Engineering",
    displayCategory: "Hackathons & Live",
    role: "Frontend Engineer",
    date: "2024",
    status: "Live Product",
    metricBadge: "greenlab.diamonds",
    icon: <FiExternalLink size={18} className="text-zinc-300" />,
    problem:
      "Luxury sustainable diamond brands require exceptional visual aesthetics, diamond education clarity, and seamless mobile responsiveness to build buyer trust.",
    whyBuilt:
      "Engaged to build a high-end digital web presence, proving technical execution in commercial e-commerce and luxury product presentation outside academic projects.",
    solution:
      "Developed a modern, elegant web experience with high-fidelity imagery presentation, interactive education modules on diamond cuts and sustainability, and fast loading performance.",
    architecture: [
      "Modern responsive frontend architecture optimized for high-res imagery.",
      "SEO and metadata configuration for brand discoverability.",
      "Interactive product showcase galleries and certification details.",
      "Live deployment at greenlab.diamonds.",
    ],
    techStack: ["HTML5 / CSS3", "JavaScript", "React / UI Frameworks", "SEO", "Cloud Hosting"],
    contributions: [
      "Developed frontend pages, product galleries, and educational sections.",
      "Optimized media assets to ensure swift page load times despite rich imagery.",
      "Configured production deployment on custom domain greenlab.diamonds.",
    ],
    challenges: [
      "Balancing high-resolution diamond imagery with fast performance and low bounce rate.",
    ],
    results: [
      "Live production site at greenlab.diamonds",
      "Elegant luxury brand presentation",
      "High mobile responsiveness across all devices",
    ],
    learnings:
      "Gained appreciation for visual polish, typography hierarchy, and conversion-focused web design in luxury commerce.",
    futureRoadmap: ["3D interactive diamond customizer", "Live diamond inventory API integration"],
    liveUrl: "https://greenlab.diamonds",
    githubUrl: null,
  },
  {
    id: "smartcommerce",
    title: "SmartCommerceAI",
    subtitle: "AI-Powered Dynamic Pricing & Customer Intelligence System",
    tagline: "Predictive e-commerce intelligence concept utilizing AI for dynamic price optimization and customer behavior modeling.",
    category: "AI & Commerce",
    displayCategory: "AI & Machine Learning",
    role: "AI Systems Architect",
    date: "2025",
    status: "Architecture Concept",
    metricBadge: "ML Intelligence",
    icon: <FiCpu size={18} className="text-zinc-300" />,
    problem:
      "Static pricing and generic product recommendations in e-commerce result in missed revenue opportunities and suboptimal conversion rates.",
    whyBuilt:
      "Designed as an applied AI research concept exploring how predictive machine learning and dynamic reinforcement pricing models can optimize merchant revenue.",
    solution:
      "An intelligent e-commerce architecture that analyzes demand signals, competitor trends, and browsing sessions to dynamically recommend price adjustments and personalized item bundles.",
    architecture: [
      "Data pipeline ingesting competitor pricing, inventory levels, and session clicks.",
      "Predictive regression and clustering models forecasting elasticity and churn risk.",
      "Dynamic pricing engine calculating optimal margin and conversion probabilities.",
      "Dashboard for merchants to view pricing recommendations and revenue impact simulation.",
    ],
    aiMlComponent:
      "Employs Scikit-learn regression trees and clustering algorithms to map price elasticity and segment customer purchase propensity.",
    techStack: ["Python", "Scikit-learn", "Pandas", "FastAPI", "React", "Tailwind CSS"],
    contributions: [
      "Architected the dynamic pricing mathematical model and data schema.",
      "Designed the merchant intelligence dashboard UI.",
      "Drafted API specifications for e-commerce catalog synchronization.",
    ],
    challenges: [
      "Modeling price elasticity without causing customer trust degradation.",
      "Handling sparse historical data for newly listed items.",
    ],
    results: [
      "Complete system architectural blueprint and ML pipeline design",
      "Simulated revenue uplift models on benchmark datasets",
    ],
    learnings:
      "Understood how mathematical ML models must be constrained by business guardrails and consumer psychology in commercial settings.",
    futureRoadmap: ["Live Shopify app integration", "Real-time competitor scraping engine", "A/B testing automation"],
    liveUrl: null,
    githubUrl: "https://github.com/anshpatoliya27",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyData | null>(null);

  const filteredProjects =
    activeCategory === "All Projects"
      ? projectsData
      : projectsData.filter((p) => p.displayCategory === activeCategory || p.category.includes(activeCategory));

  return (
    <section id="projects" className="py-24 bg-black border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
              Featured Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Engineered Systems & Products
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-white text-black font-semibold"
                    : "bg-zinc-900 text-zinc-400 hover:text-white border border-white/[0.06]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="apple-card p-7 flex flex-col justify-between hover:border-zinc-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center">
                    {project.icon}
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400 px-2.5 py-0.5 rounded bg-zinc-900 border border-white/[0.06]">
                    {project.metricBadge}
                  </span>
                </div>

                <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider block mb-1">
                  {project.category}
                </span>

                <h3 className="text-lg font-bold text-white mb-2">
                  {project.title}
                </h3>

                <p className="text-xs text-zinc-400 font-light leading-relaxed mb-6">
                  {project.tagline}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 pb-4 mb-4 border-b border-white/[0.06]">
                  {project.techStack.slice(0, 4).map((t, idx) => (
                    <span key={idx} className="text-[10px] font-mono text-zinc-400 px-2 py-0.5 rounded bg-zinc-900">
                      {t}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="text-[10px] font-mono text-zinc-600 px-1 py-0.5">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setSelectedCaseStudy(project)}
                    className="text-xs font-medium text-white hover:text-zinc-300 flex items-center gap-1 transition-colors"
                  >
                    <FiFileText size={13} />
                    <span>Case Study</span>
                    <FiArrowRight size={12} />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-white transition-colors"
                        aria-label="GitHub source"
                      >
                        <FiGithub size={15} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-white transition-colors"
                        aria-label="Live product"
                      >
                        <FiExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />
    </section>
  );
}
