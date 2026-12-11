import dental from "/dental-ai-detection-system.png";
import call from "/ai-call-intelligence.png";
import image from "/ai-based-image-recognition.png";
import alert from "/ai-alert-intelligence.png";
import twin from "/intelligent-3d-digital-twin.png";
import insurance from "/insurance-policy-intelligence.png";

export const projects = [
  {
    title: "Dental AI Detection System",
    slug: "dental-ai-detection-system",
    category: "Healthcare AI",
    tagline: "An AI-powered diagnostic platform that detects cavities from dental radiographs.",
    heroImage: dental,
    highlights: [{ title: "Computer Vision" }, { title: "Medical Tech" }]
  },
  {
    title: "AI Call Intelligence",
    slug: "ai-call-intelligence",
    category: "Enterprise AI",
    tagline: "A real-time call intelligence platform with transcription and sentiment analysis.",
    heroImage: call,
    highlights: [{ title: "NLP" }, { title: "Real-time Processing" }]
  },
  {
    title: "AI-Based Image Recognition",
    slug: "ai-based-image-recognition",
    category: "Automation",
    tagline: "An AI-powered visual recognition system for instant asset identification.",
    heroImage: image,
    highlights: [{ title: "Image Processing" }, { title: "Asset Management" }]
  },
  {
    title: "AI Alert Intelligence",
    slug: "ai-alert-intelligence",
    category: "DevOps / SRE",
    tagline: "An AI-driven alert intelligence platform that transforms unstructured alerts.",
    heroImage: alert,
    highlights: [{ title: "Automated Routing" }, { title: "Incident Mgmt" }]
  },
  {
    title: "Intelligent 3D Digital Twin",
    slug: "intelligent-3d-digital-twin",
    category: "Infrastructure",
    tagline: "An immersive digital twin platform for infrastructure visualization and remote collaboration.",
    heroImage: twin,
    highlights: [{ title: "3D Visualization" }, { title: "Web GL" }]
  },
  {
    title: "Insurance Policy Intelligence",
    slug: "insurance-policy-intelligence",
    category: "Fintech",
    tagline: "An AI-powered platform for policy digitization, renewal tracking, and OCR extraction.",
    heroImage: insurance,
    highlights: [{ title: "OCR Extraction" }, { title: "Automation Lifecycle" }]
  }
];

export const PROJECT_SPECIALS = {
  "dental-ai-detection-system": {
    themeColor: "sapphire", 
    headingBefore: "Dental AI",
    headingHighlight: "Diagnostic",
    headingAfter: "Platform",
    subheading:
      "An enterprise-grade computer vision system designed to analyze digital dental radiographs, lowering clinical diagnostic blindspots and streamlining patient chart validations.",
    bullets: [
      {
        icon: "brain",
        text: "Automated pathology localization leveraging highly optimized convolutional neural networks (CNN).",
      },
      {
        icon: "trendingup",
        text: "Delivered an empirical 50–70% reduction in manual case triage times for corporate clinics.",
      },
      {
        icon: "shieldcheck",
        text: "Establishes a uniform diagnostic baseline, mitigating high-risk insurance billing omission errors.",
      },
    ],
  },

  "ai-call-intelligence": {
    themeColor: "sapphire",
    headingBefore: "Voice Analytics &",
    headingHighlight: "Call Intelligence",
    headingAfter: "Engine",
    subheading:
      "A high-throughput, real-time audio pipeline engineered to execute automated speech-to-text transcription, tokenized sentiment metrics, and continuous compliance risk discovery.",
    bullets: [
      {
        icon: "mic",
        text: "Sub-second low-latency audio stream processing with intelligent multi-speaker diarization loops.",
      },
      {
        icon: "shield",
        text: "Automatic PII sanitization and regulatory corporate policy adherence monitoring across thousands of streams.",
      },
      {
        icon: "trendingup",
        text: "Drives scalable customer experience retention through automated intent and sentiment scoring pipelines.",
      },
    ],
  },

  "ai-based-image-recognition": {
    themeColor: "sapphire", 
    headingBefore: "Visual AI &",
    headingHighlight: "Asset Recognition",
    headingAfter: "Network",
    subheading:
      "An intelligent, edge-compatible computer vision architecture deployed to identify industrial physical assets, eliminate human indexing catalog friction, and automate SKU mapping.",
    bullets: [
      {
        icon: "search",
        text: "Instant multi-object identification using custom cloud-trained deep learning inference models.",
      },
      {
        icon: "shieldcheck",
        text: "Reduces critical engineering supply-chain misclassifications and structural line inventory overhead.",
      },
      {
        icon: "cpu",
        text: "High-availability clustering configured to scale rapidly across more than 10,000 separate dynamic SKU arrays.",
      },
    ],
  },

  "ai-alert-intelligence": {
    themeColor: "goldPremium", 
    headingBefore: "Autonomous",
    headingHighlight: "Alert Intelligence",
    headingAfter: "Hub",
    subheading:
      "A resilient DevOps/SRE alert engine transforming unformatted transactional logs and infrastructure emails into priority-routed incident ticket workflows.",
    bullets: [
      {
        icon: "zap",
        text: "Intelligent unstructured log ingestion using custom regex tokens and LLM classification routines.",
      },
      {
        icon: "shieldcheck",
        text: "Maintains an immutable programmatic audit trial to guarantee compliance with SOC2 system health visibility.",
      },
      {
        icon: "trendingup",
        text: "Reduces mean time to acknowledge (MTTA) critical hardware exceptions from minutes down to seconds.",
      },
    ],
  },

  "intelligent-3d-digital-twin": {
    themeColor: "emeraldLuxury", 
    headingBefore: "Spatial 3D",
    headingHighlight: "Digital Twin",
    headingAfter: "Ecosystem",
    subheading:
      "An immersive, hardware-agnostic spatial web application creating precise virtual replicas of complex real-world facilities to optimize maintenance routing and cross-border team planning.",
    bullets: [
      {
        icon: "globe",
        text: "High-fidelity WebGL interactive rendering engine running smoothly across lower-powered mobile devices.",
      },
      {
        icon: "users",
        text: "Real-time coordinate syncing for simultaneous cross-team remote inspection tours.",
      },
      {
        icon: "trendingup",
        text: "Reduces total project operational site visitation dependencies, decreasing overhead up to 40%.",
      },
    ],
  },

  "insurance-policy-intelligence": {
    themeColor: "goldPremium", 
    headingBefore: "Document AI &",
    headingHighlight: "Policy Intelligence",
    headingAfter: "Pipeline",
    subheading:
      "An advanced document ingestion application implementing OCR processing models to read complex legacy insurance policies, index structural renewal terms, and track coverage statuses.",
    bullets: [
      {
        icon: "shieldcheck",
        text: "Automated key-value document data harvesting from skewed, low-resolution scanned corporate PDF records.",
      },
      {
        icon: "activity",
        text: "Dynamic lifecycle tracking engine that pushes real-time transactional alert signals ahead of contract expiration windows.",
      },
      {
        icon: "trendingup",
        text: "Significantly lowers standard administrative handling latency for commercial insurance underwriters.",
      },
    ],
  },
};

export const THEME = {
  sapphire: {
    word: "text-blue-600",
    blob1: "#2563eb",
    blob2: "#1e40af",
    blob3: "#38bdf8",
    line: "from-blue-700 via-indigo-600 to-sky-400",
    glow: "shadow-[0_0_100px_-15px_rgba(37,99,235,0.45)]",
    iconBox: "bg-gradient-to-br from-blue-500/25 to-indigo-600/10 text-blue-600 ring-blue-400/35",
    bulletBorder: "from-blue-500/50 via-indigo-400/25 to-sky-400/40",
    bulletHover: "hover:shadow-[0_16px_48px_-12px_rgba(37,99,235,0.35)]",
    grid: "rgba(37,99,235,0.06)",
    ring: "ring-blue-500/30",
    num: "text-blue-600/80",
    mesh: "from-blue-700/20 via-indigo-500/10 to-transparent",
  },
  royalPurple: {
    word: "text-violet-600",
    blob1: "#7c3aed",
    blob2: "#5b21b6",
    blob3: "#c084fc",
    line: "from-violet-700 via-purple-600 to-fuchsia-400",
    glow: "shadow-[0_0_100px_-15px_rgba(124,58,237,0.45)]",
    iconBox: "bg-gradient-to-br from-violet-500/25 to-purple-600/10 text-violet-600 ring-violet-400/35",
    bulletBorder: "from-violet-500/50 via-purple-400/25 to-fuchsia-400/40",
    bulletHover: "hover:shadow-[0_16px_48px_-12px_rgba(124,58,237,0.35)]",
    grid: "rgba(124,58,237,0.06)",
    ring: "ring-violet-500/30",
    num: "text-violet-600/80",
    mesh: "from-violet-700/20 via-purple-500/10 to-transparent",
  },
  emeraldLuxury: {
    word: "text-emerald-600",
    blob1: "#059669",
    blob2: "#065f46",
    blob3: "#2dd4bf",
    line: "from-emerald-700 via-teal-600 to-cyan-400",
    glow: "shadow-[0_0_100px_-15px_rgba(5,150,105,0.45)]",
    iconBox: "bg-gradient-to-br from-emerald-500/25 to-teal-600/10 text-emerald-600 ring-emerald-400/35",
    bulletBorder: "from-emerald-500/50 via-teal-400/25 to-cyan-400/40",
    bulletHover: "hover:shadow-[0_16px_48px_-12px_rgba(5,150,105,0.35)]",
    grid: "rgba(5,150,105,0.06)",
    ring: "ring-emerald-500/30",
    num: "text-emerald-600/80",
    mesh: "from-emerald-700/20 via-teal-500/10 to-transparent",
  },
  rubyRed: {
    word: "text-rose-600",
    blob1: "#dc2626",
    blob2: "#991b1b",
    blob3: "#fb7185",
    line: "from-rose-700 via-red-600 to-pink-400",
    glow: "shadow-[0_0_100px_-15px_rgba(220,38,38,0.4)]",
    iconBox: "bg-gradient-to-br from-rose-500/25 to-red-600/10 text-rose-600 ring-rose-400/35",
    bulletBorder: "from-rose-500/50 via-red-400/25 to-pink-400/40",
    bulletHover: "hover:shadow-[0_16px_48px_-12px_rgba(220,38,38,0.35)]",
    grid: "rgba(220,38,38,0.06)",
    ring: "ring-rose-500/30",
    num: "text-rose-600/80",
    mesh: "from-rose-700/20 via-red-500/10 to-transparent",
  },
  goldPremium: {
    word: "text-amber-600",
    blob1: "#d97706",
    blob2: "#92400e",
    blob3: "#facc15",
    line: "from-amber-700 via-orange-600 to-yellow-400",
    glow: "shadow-[0_0_100px_-15px_rgba(217,119,6,0.4)]",
    iconBox: "bg-gradient-to-br from-amber-500/25 to-orange-600/10 text-amber-600 ring-amber-400/35",
    bulletBorder: "from-amber-500/50 via-orange-400/25 to-yellow-400/40",
    bulletHover: "hover:shadow-[0_16px_48px_-12px_rgba(217,119,6,0.35)]",
    grid: "rgba(217,119,6,0.06)",
    ring: "ring-amber-500/30",
    num: "text-amber-600/80",
    mesh: "from-amber-700/20 via-orange-500/10 to-transparent",
  },
  graphite: {
    word: "text-slate-700",
    blob1: "#334155",
    blob2: "#0f172a",
    blob3: "#64748b",
    line: "from-slate-800 via-slate-700 to-slate-500",
    glow: "shadow-[0_0_100px_-15px_rgba(51,65,85,0.35)]",
    iconBox: "bg-gradient-to-br from-slate-500/20 to-slate-700/10 text-slate-700 ring-slate-400/30",
    bulletBorder: "from-slate-500/50 via-slate-400/25 to-slate-300/40",
    bulletHover: "hover:shadow-[0_16px_48px_-12px_rgba(51,65,85,0.3)]",
    grid: "rgba(51,65,85,0.06)",
    ring: "ring-slate-500/30",
    num: "text-slate-600/80",
    mesh: "from-slate-800/20 via-slate-600/10 to-transparent",
  },
};

export const PROJECT_DETAILS_CONTENT = {
  "ai-based-image-recognition": {
    businessVision: [
      "Deploy localized, high-speed deep learning inference clusters to perform visual inventory classification on site.",
      "Completely bypass error-prone human SKU selections within core distribution management panels.",
      "Deliver native responsive performance to field personnel utilizing dynamic web camera snapshots.",
      "Formulate a scalable analytical loop that increases model identification accuracy directly with data generation."
    ],
    problemStatement: [
      "Traditional physical equipment auditing is slow, expensive, and subject to operator error.",
      "Elevated downstream misclassification rates during dynamic infrastructure support request logs.",
      "Strict dependency on historic tribal knowledge and manual serial reference lookups.",
      "High operational friction managing an inventory scope scaling past 10,000 discrete product codes.",
      "Compounding latency across remote distribution hubs due to misidentified parts distribution."
    ],
    solutions: [
      "Engineered automated asset boundary localization utilizing specialized object detection neural nets.",
      "Abstracted complex parts numbering lists into background vector similarity spaces.",
      "Standardized multi-tenant classification logic via low-latency API proxy gateways.",
      "Implemented intelligent confidence thresholds to filter out blurry field photos before server ingestion.",
      "Developed an adaptive multi-category classification map supporting high-concurrency client requests."
    ],
    benefits: [
      "Sub-second asset detection metrics directly via standard enterprise web environments.",
      "Erased time sinks linked with legacy manual asset SKU lookups.",
      "Drastically lowered fulfillment mistakes caused by mistaken equipment entry inputs.",
      "Accelerated processing timeframes for downstream preventative maintenance operations.",
      "Elevated general field technician output metrics across distribution zones.",
      "Reduced long-term technical onboarding dependencies for newer operations hires."
    ],
    techStack: ["python", "nodejs", "aws", "react"]
  },

  "ai-alert-intelligence": {
    businessVision: [
      "Re-engineer unformatted raw server notification strings into strict, typed analytical structures.",
      "Build real-time AI-guided exception routing strategies to eliminate Tier-1 technical overhead.",
      "Automate notification lifecycle triggers across external alerting vendors with zero structural lag.",
      "Isolate critical system fail-states immediately to minimize company-wide platform downtime.",
      "Provide technical directors with granular control over systemic logic flows using dynamic configuration arrays."
    ],
    problemStatement: [
      "Legacy transactional telemetry alerts demand manual tracking, triage, and human engineering dispatch.",
      "Crucial system diagnostic data gets lost inside deeply nested text logs and diagnostic trace layers.",
      "Unoptimized, inconsistent incident escalation flows leave high-risk operations events hanging.",
      "Lack of clean developer interfaces to modify live production error filtering constraints on the fly.",
      "Escalating response times directly threat service level agreements (SLAs) during peak traffic hours."
    ],
    solutions: [
      "Implemented named entity recognition (NER) models to pull key platform attributes directly from inbound content.",
      "Coupled pattern recognition hashes with scalable GPT-driven semantic classification rules.",
      "Delivered a microservice architecture built to safely ingest high-throughput webhook streams.",
      "Configured distributed multi-channel communication relays mapping alerts across SMS, Email, and internal webhooks.",
      "Built a seamless evolutionary upgrade path transitioning safely from raw rule matrices to predictive AI triage models."
    ],
    benefits: [
      "Completely removed manual sorting workflows from incoming support email infrastructure operations.",
      "Enabled instant identification of critical system risks, identifying impacted architecture components instantly.",
      "Optimized incident ownership routing rules to send issues to the correct infrastructure team on the first pass.",
      "Drove median incident response timelines down from loose minute ranges into definitive millisecond actions.",
      "Gave organizational administrators fine-grained control to shape event rules based on explicit operational criteria.",
      "Strengthened continuous internal compliance reporting metrics across modern security auditing cycles."
    ],
    techStack: ["openai", "nodejs", "aws", "react", "postgresql"]
  },

  "intelligent-3d-digital-twin": {
    businessVision: [
      "Map real-world infrastructure into high-fidelity, interactive spatial vectors on the web.",
      " Democratize reality capture file parsing using universal, mobile-first scan formats.",
      "Facilitate secure global collaboration paths across virtual infrastructure boundaries.",
      "Improve early physical vulnerability recognition and track compliance markers remotely.",
      "Unify isolated environmental operational data points straight inside an immersive UI layer."
    ],
    problemStatement: [
      "Prohibitive subscription licensing frameworks and vendor lock-in around closed-source virtual spatial layers.",
      "Geographically isolated engineering assets lack visibility without expensive, repeat field deployments.",
      "Unstructured file versions make coordinating safety audit field data complicated and slow.",
      "Disjointed physical layout documents make fast facility disaster planning mapping highly complex.",
      "Excessive on-site structural inspections expand logistics overhead costs and impact turnaround timelines."
    ],
    solutions: [
      "Disrupted dependency loops tying business users to closed, fee-heavy digital twin service vendors.",
      "Optimized automated mesh loading logic to handle raw, dense spatial capture files smoothly within browser viewports.",
      "Accelerated safety assessment preparation through integrated coordinate system plotting inside the digital grid.",
      "Constructed custom peer-to-peer data syncing to connect remote teams directly over virtual models.",
      "Engineered real-time context pinning to link live metrics logs directly to real-world geometric coordinates.",
      "Unified disconnected site operational assets into a single cloud-accessible interactive environment."
    ],
    benefits: [
      "Enabled immediate real-time spatial oversight of distant properties straight from existing user browser setups.",
      "Drastically speeded up spatial project preparation timelines and facility upgrade assessments.",
      "Reduced operational dependencies on specialized third-party geometric asset visualization software suites.",
      "Connected distributed operations networks together over a single unified source of structural truth.",
      "Cut down physical site evaluation travel expenses while speeding up overall auditing cadences."
    ],
    techStack: ["nodejs", "aws", "matterport", "flutter", "mongodb", "react"]
  },

  "insurance-policy-intelligence": {
    businessVision: [
      "Convert opaque, unstructured legal insurance documents into rich, queryable data entities via document intelligence.",
      "Accelerate manual contract review flows by automatically surfacing core contract parameters.",
      "Mitigate business operational exposures using predictive, systematic renewal tracking frameworks.",
      "Drive down standard paper-handling processing friction through scalable document-to-data automation paths.",
      "Establish a centralized, encrypted, enterprise-grade repository for global corporate policies."
    ],
    problemStatement: [
      "Massive legacy portfolios stored as static, unsearchable multi-page document image PDFs.",
      "Manual ledger entry procedures create structural operational overhead and expose companies to fat-finger errors.",
      "Opaque tracking of contract expirations and complex renewal stipulations increases lapse risks.",
      "Fragmented data siloes prevent efficient enterprise-wide document querying and status overviews.",
      "High human payroll consumption directed at mundane verification loops instead of risk mitigation analytics.",
      "Financial exposure stemming from unexpected policy lapses due to poor alert notification frameworks."
    ],
    solutions: [
      "Architected a scalable document digitization engine using a modern, performant database schema design.",
      "Built resilient OCR text extraction pipelines with customized image binarization and cleaning routines.",
      "Integrated a secure human-in-the-loop review interface to verify low-confidence optical field data anomalies.",
      "Created transactional alert messaging architectures triggering reminders across SMS and SMTP protocols.",
      "Developed a granular policy tracking module charting amendment structures, values, and expiration scopes."
    ],
    benefits: [
      "Completely digitized legacy paper pipelines, instantly processing thousands of historical client files.",
      "Drove measurable improvements in core document parsing accuracy, limiting downstream validation checks.",
      "Established automatic renewal alerts that eliminate exposure risks stemming from unexpected contract expirations.",
      "Created a centralized analytical registry, offering instant searchable clarity into general corporate portfolios.",
      "Greatly accelerated internal policy lookup speeds, simplifying corporate contract compliance checks.",
      "Boosted processing efficiency metrics across underwriting and contract verification groups."
    ],
    techStack: ["mongodb", "nodejs", "angular", "python"]
  },

  "dental-ai-detection-system": {
    businessVision: [
      "Deploy deep learning visual scoring models to detect subtle dental pathologies on x-ray images.",
      "Lighten repetitive daily radiological diagnostic sorting workflows for clinical specialists.",
      "Boost patient diagnostic confidence via transparent, mathematically backed probability indicators.",
      "Provide secure, rapid clinical decision workflows designed to keep pace with modern patient loads.",
      "Integrate automated chart auditing features into busy high-volume institutional healthcare practices."
    ],
    problemStatement: [
      "Manual evaluation of dental panoramic radiographs is highly prone to visual fatigue and micro-omissions.",
      "Escalating patient load charts create operational backlogs and exhaust available diagnostic bandwidth.",
      "Varying practitioner interpretation baselines generate inconsistent diagnostic reporting standards.",
      "Lack of structured digital tracking frameworks hinders long-term patient diagnostic accuracy review.",
      "Elevated exposure to delayed pathology calls during early-stage asymptomatic development windows."
    ],
    solutions: [
      "Designed a secure, multi-tenant web application utilizing an asynchronous server processing loop.",
      "Implemented sandboxed file storage spaces enforcing absolute diagnostic isolation between distinct medical clinics.",
      "Built a specialized Python inference microservice running optimized neural network calculations.",
      "Configured advanced object detection anchors to locate and highlight micro-pathologies within high-resolution dental plates.",
      "Engineered automated image preprocessing filters to handle diverse contrast curves from different x-ray hardware models."
    ],
    bullets: [
      {
        icon: "brain",
        text: "AI-powered cavity detection from dental X-rays via custom-trained CNN algorithms.",
      },
      {
        icon: "trendingup",
        text: "Delivered an empirical 50–70% reduction in manual case triage times for corporate clinics.",
      },
      {
        icon: "shieldcheck",
        text: "Improves diagnostic consistency and reduces oversight risk through automated confidence boundaries.",
      },
    ],
    benefits: [
      "Achieved confirmed reductions in average diagnostic file validation timelines for partner medical facilities.",
      "Stabilized clinical reporting consistency profiles across highly varied radiographic plate imagery inputs.",
      "Accelerated downstream charting turnarounds, significantly boosting total daily patient throughput potentials.",
      "Provided an excellent visual validation layer that aids patient communication and case acceptance curves.",
      "Established structural audit tracking trails, making historic case reviews clear, quick, and simple to compute."
    ],
    techStack: ["angular", "nodejs", "python", "mongodb"]
  },

  "ai-call-intelligence": {
    businessVision: [
      "Architect a robust real-time conversational intelligence system designed for large enterprise call setups.",
      "Enable streaming transcription engines alongside real-time algorithmic conversational value checks.",
      "Improve global risk visibility, training compliance benchmarks, and automated script assurance tracking.",
      "Minimize post-call wrapping times by delivering machine-generated summaries directly into active CRM setups."
    ],
    problemStatement: [
      "Legacy call center call logging systems lack actionable, sub-second natural language processing insights.",
      "Post-call manual sample reviews catch less than 2% of overall conversational compliance violations.",
      "Inability to flag sudden call escalation patterns or critical compliance keywords during active conversations.",
      "Poor contextual insights around agent scripts leaves leadership without true performance quality analytics.",
      "Monolithic audio storage layouts complicate distributed multi-stream indexing and fast text queries."
    ],
    solutions: [
      "Constructed real-time VoIP media stream routing utilizing distributed media bridge connection gateways.",
      "Wired highly accurate deep learning audio-to-text models running optimized transcription pipelines.",
      "Deployed advanced natural language algorithms to perform diarization, language translation, and instant summaries.",
      "Built live streaming metrics dashboards charting continuous customer sentiment shift velocities.",
      "Indexed clean conversation text records into distributed search clusters for instantaneous historical lookup speeds."
    ],
    benefits: [
      "Empowered management teams with instantaneous live visibility into customer interaction performance patterns.",
      "Strengthened corporate litigation risk positions through automated screening of active conversational audio paths.",
      "Lowered operational team wrap-up latency by implementing automatic, structured machine notes generation.",
      "Maximized training development loops by highlighting true agent performance trends at scale.",
      "Provided customer relationship systems with clear, data-driven interaction insights to optimize retention playbooks."
    ],
    techStack: ["angular", "nodejs", "twilio", "aws", "openai", "chatgpt", "postgresql"]
  }
};