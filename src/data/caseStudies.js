import erp from "../images/erp.png";
import restaurant from "../images/restaurant.png";
import survey from "../images/survey.png";
import elearning from "../images/elearning.png";
import hrms from "../images/hrms.png";
import factory from "../images/factory.png";
import cake from "../images/cake.png";
import pharma from "../images/pharma.png";

const caseStudies = [
  {
    id: 1,
    slug: "erp-solution-fmcg-retail",
    title: "ERP Solution for FMCG & Retail Industry",
    shortTitle: "Enterprise ERP",
    category: "Enterprise Software",
    industry: "FMCG, Retail",
    featured: true,
    featuredImage: erp,
    thumbnail: erp,
    company: "Confidential Client",
    duration: "8 Months",
    year: "2025",
    status: "Completed",
    seo: {
      title: "ERP Solution for FMCG & Retail Industry | Case Study | Swap Infotech",
      description: "Discover how Swap Infotech developed a centralized ERP platform to automate HR, Sales, Production, CRM, Inventory and Finance for FMCG and Retail businesses.",
      keywords: [
        "ERP Development",
        "Retail ERP",
        "FMCG Software",
        "Inventory Management",
        "Production ERP",
        "Business Automation",
        "CRM",
        "HRMS"
      ],
      canonical: "https://www.swapinfotech.com/case-studies/erp-solution-fmcg-retail",
      ogImage: "https://www.swapinfotech.com/images/case-studies/erp-og.webp",
      robots: "index, follow"
    },
    hero: {
      heading: "Building a Scalable ERP Platform for Modern Retail Operations",
      subHeading: "Centralized operations across HR, Inventory, Sales, CRM, Production and Finance."
    },
    overview: "An enterprise ERP platform built to digitize business operations and provide complete operational visibility, streamlining cross-departmental coordination for high-volume FMCG and retail environments.",
    businessVision: [
      "Establish a unified digital backbone to eliminate data silos across multiple retail outlets and manufacturing units.",
      "Automate repetitive manual workflows to accelerate transaction velocity and reduce human error.",
      "Gain real-time enterprise-wide visibility into financial health, inventory levels, and production metrics."
    ],
    problemStatement: [
      "Fragmented legacy tools caused severe communication gaps between the sales floor, warehouse, and finance teams.",
      "Lack of centralized inventory tracking frequently led to stockouts of high-demand items and overstocking of slow-moving goods.",
      "Manual payroll processing and attendance management were time-consuming and prone to discrepancies."
    ],
    solutions: [
      "Developed a robust, modular ERP architecture featuring integrated modules for HR, Sales, Production, CRM, Inventory, and Finance.",
      "Implemented automated stock reordering triggers and real-time ledger updates using secure REST APIs.",
      "Created an intuitive Angular-based frontend dashboard backed by a high-performance Node.js and MySQL infrastructure hosted on AWS."
    ],
    benefits: [
      "Achieved 100% process automation across 8 core departments, significantly lowering operational overhead.",
      "Reduced order fulfillment time by 35% through real-time inventory visibility and automated routing.",
      "Improved cross-departmental data accuracy, enabling faster, data-driven executive decision-making."
    ],
    technologies: [
      "Node.js",
      "REST API",
      "AWS",
      "MySQL",
      "Angular",
      "Git"
    ],
    metrics: [
      {
        label: "Modules",
        value: "6+"
      },
      {
        label: "Departments",
        value: "8"
      },
      {
        label: "Automation",
        value: "100%"
      }
    ]
  },

  {
    id: 2,
    slug: "restaurant-supply-chain-management",
    title: "Restaurant Supply Chain Management",
    shortTitle: "Restaurant Asset Management",
    category: "Food Industry",
    industry: "Restaurant",
    featured: true,
    featuredImage: restaurant,
    thumbnail: restaurant,
    company: "Confidential Client",
    duration: "6 Months",
    year: "2025",
    status: "Completed",
    seo: {
      title: "Restaurant Asset Management Software | Case Study | Swap Infotech",
      description: "QR based asset lifecycle management platform for restaurant equipment and maintenance.",
      keywords: [
        "Restaurant Software",
        "QR Asset Management",
        "Equipment Tracking",
        "Supply Chain Solutions"
      ],
      canonical: "https://www.swapinfotech.com/case-studies/restaurant-supply-chain-management",
      ogImage: "https://www.swapinfotech.com/images/case-studies/restaurant-og.webp",
      robots: "index, follow"
    },
    hero: {
      heading: "Streamlining Equipment Lifecycles with QR-Based Restaurant Management",
      subHeading: "End-to-end tracking, maintenance scheduling, and asset auditing for multi-location restaurants."
    },
    overview: "A specialized QR-based asset lifecycle management and supply chain platform designed to minimize kitchen equipment downtime and track maintenance records across restaurant chains.",
    businessVision: [
      "Digitize the entire inventory of kitchen machinery and supply assets using unique QR identifiers.",
      "Proactively schedule preventive maintenance to prevent costly kitchen equipment failures during peak operating hours.",
      "Simplify audit compliance and vendor warranty tracking through a centralized digital ledger."
    ],
    problemStatement: [
      "Multi-location restaurant branches struggled with paper-based asset logs, leading to missing maintenance schedules and lost equipment.",
      "Unplanned equipment breakdowns caused severe disruptions in kitchen operations and increased emergency repair costs.",
      "Lack of centralized visibility made it difficult to track asset depreciation and replacement timelines."
    ],
    solutions: [
      "Engineered a mobile-responsive web platform capable of generating and scanning dynamic QR codes linked to comprehensive asset profiles.",
      "Integrated automated ticketing workflows that notify maintenance teams instantly when a staff member scans a malfunctioning unit.",
      "Built a centralized dashboard providing analytics on equipment health, repair history, and lifecycle costs."
    ],
    benefits: [
      "Decreased unexpected equipment downtime by 40% via automated preventive maintenance alerts.",
      "Saved administrative hours by replacing manual spreadsheets with instant QR code scanning audits.",
      "Optimized replacement budgeting through clear insights into asset wear and tear."
    ],
    technologies: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
      "AWS"
    ],
    metrics: [
      {
        label: "Downtime Reduction",
        value: "40%"
      },
      {
        label: "Faster Audit",
        value: "3x"
      },
      {
        label: "Asset Tracking",
        value: "100%"
      }
    ]
  },

  {
    id: 3,
    slug: "enterprise-survey-voting-platform",
    title: "Enterprise Survey & Digital Voting Platform",
    shortTitle: "Enterprise Voting",
    category: "Enterprise Software",
    industry: "FMCG",
    featured: true,
    featuredImage: survey,
    thumbnail: survey,
    company: "Confidential Client",
    duration: "4 Months",
    year: "2024",
    status: "Completed",
    seo: {
      title: "Enterprise Survey & Digital Voting Platform | Case Study | Swap Infotech",
      description: "Secure, high-concurrency survey and digital voting platform built for large-scale enterprise feedback and stakeholder elections.",
      keywords: [
        "Digital Voting Platform",
        "Enterprise Survey Software",
        "Secure Polling System",
        "FMCG Feedback Tools"
      ],
      canonical: "https://www.swapinfotech.com/case-studies/enterprise-survey-voting-platform",
      ogImage: "https://www.swapinfotech.com/images/case-studies/survey-og.webp",
      robots: "index, follow"
    },
    hero: {
      heading: "Secure, Real-Time Digital Voting and Enterprise Feedback",
      subHeading: "Ensuring tamper-proof polling, rapid data aggregation, and high-concurrency survey execution."
    },
    overview: "A secure, high-concurrency digital polling and survey platform engineered to handle large-scale internal elections, consumer research, and stakeholder feedback collection for enterprise organizations.",
    businessVision: [
      "Provide a highly secure, cryptographic voting mechanism that guarantees ballot secrecy and absolute accuracy.",
      "Enable real-time survey distribution and instant response aggregation across distributed employee or consumer bases.",
      "Eliminate manual vote counting and paper ballot vulnerabilities."
    ],
    problemStatement: [
      "Traditional voting methods were slow, labor-intensive, and lacked verifiable audit trails.",
      "Existing survey tools crashed or lagged under massive concurrent traffic spikes during company-wide corporate votes.",
      "Data privacy compliance was a major concern when handling sensitive internal corporate feedback."
    ],
    solutions: [
      "Developed a robust voting engine with end-to-end data encryption and strict access control mechanisms.",
      "Optimized backend request handling using caching layers to comfortably process thousands of simultaneous votes without latency.",
      "Designed a flexible survey builder allowing administrators to deploy custom questionnaires with rich media and conditional logic."
    ],
    benefits: [
      "Achieved 99.9% system uptime during high-concurrency corporate voting events.",
      "Reduced result tabulation time from days to mere seconds with automated real-time analytics.",
      "Enhanced voter participation rates by 50% via convenient, secure mobile and web access."
    ],
    technologies: [
      "Vue.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "Docker"
    ],
    metrics: [
      {
        label: "Concurrent Users",
        value: "10K+"
      },
      {
        label: "Uptime",
        value: "99%"
      },
      {
        label: "Tabulation Time",
        value: "Instant"
      }
    ]
  },

  {
    id: 4,
    slug: "interactive-elearning-platform",
    title: "Interactive E-Learning Platform",
    shortTitle: "EdTech Platform",
    category: "Education",
    industry: "EdTech",
    featured: true,
    featuredImage: elearning,
    thumbnail: elearning,
    company: "Confidential Client",
    duration: "7 Months",
    year: "2024",
    status: "Completed",
    seo: {
      title: "Interactive E-Learning Platform | Case Study | Swap Infotech",
      description: "Scalable EdTech e-learning platform featuring video streaming, real-time quizzes, student progress tracking, and interactive virtual classrooms.",
      keywords: [
        "E-Learning Platform",
        "EdTech Software",
        "Online Learning Portal",
        "Virtual Classroom Development"
      ],
      canonical: "https://www.swapinfotech.com/case-studies/interactive-elearning-platform",
      ogImage: "https://www.swapinfotech.com/images/case-studies/elearning-og.webp",
      robots: "index, follow"
    },
    hero: {
      heading: "Transforming Digital Education with Immersive E-Learning Solutions",
      subHeading: "Empowering learners and educators with high-performance video streaming, quizzes, and live tracking."
    },
    overview: "An engaging, feature-rich EdTech platform built to deliver seamless video content, real-time interactive assessments, and comprehensive learning path management for students worldwide.",
    businessVision: [
      "Create an engaging digital campus experience that mirrors physical classroom interaction.",
      "Provide instructors with powerful tools to design courses, track student engagement, and grade assignments effortlessly.",
      "Ensure high-speed video streaming across varying internet bandwidth connections."
    ],
    problemStatement: [
      "Existing platforms suffered from video buffering issues and lacked interactive elements to keep students engaged.",
      "Instructors struggled to gain actionable insights into individual student learning bottlenecks.",
      "Course navigation was cluttered, resulting in high drop-off rates before course completion."
    ],
    solutions: [
      "Integrated adaptive bitrate video streaming pipelines to ensure smooth playback on both high-speed and low-bandwidth connections.",
      "Built interactive quiz modules with instant feedback loops and gamified progress indicators.",
      "Designed clean, student-centric user interfaces with automated certificate generation upon course completion."
    ],
    benefits: [
      "Increased student course completion rates by 45% through gamification and intuitive navigation.",
      "Delivered buffer-free video streaming to over thousands of concurrent active learners.",
      "Streamlined instructor workload by automating assignment grading and attendance logs."
    ],
    technologies: [
      "React",
      "Node.js",
      "AWS S3 & CloudFront",
      "PostgreSQL",
      "WebRTC"
    ],
    metrics: [
      {
        label: "Completion Rate",
        value: "+45%"
      },
      {
        label: "Streaming Quality",
        value: "1080p"
      },
      {
        label: "Active Learners",
        value: "50K+"
      }
    ]
  },

  {
    id: 5,
    slug: "smart-hr-payroll-solution",
    title: "Smart HR & Payroll Solution",
    shortTitle: "Smart HRMS",
    category: "HR Tech",
    industry: "Enterprise",
    featured: true,
    featuredImage: hrms,
    thumbnail: hrms,
    company: "Confidential Client",
    duration: "5 Months",
    year: "2025",
    status: "Completed",
    seo: {
      title: "Smart HR & Payroll Solution | Case Study | Swap Infotech",
      description: "Automated HR and payroll management system featuring biometric attendance integration, tax computation, leave tracking, and employee self-service portals.",
      keywords: [
        "HRMS Development",
        "Payroll Software",
        "Attendance Management",
        "Employee Self Service Portal"
      ],
      canonical: "https://www.swapinfotech.com/case-studies/smart-hr-payroll-solution",
      ogImage: "https://www.swapinfotech.com/images/case-studies/hrms-og.webp",
      robots: "index, follow"
    },
    hero: {
      heading: "Automating Workforce Management with Smart HR & Payroll Software",
      subHeading: "Streamlining attendance tracking, multi-tier leave workflows, automated tax computations, and employee self-service."
    },
    overview: "An enterprise-grade Human Resource Management System (HRMS) designed to eliminate HR bottlenecks, automate complex payroll calculations, and empower employees through a self-service portal.",
    businessVision: [
      "Streamline end-to-end HR operations from recruitment onboarding to final employee offboarding.",
      "Eliminate calculation errors in payroll disbursement and tax deductions through automated rule engines.",
      "Improve employee satisfaction by providing a transparent, self-service portal for leave requests and payslips."
    ],
    problemStatement: [
      "Manual payroll generation consumed days of HR team bandwidth every month and frequently resulted in calculation errors.",
      "Tracking leaves and attendance across multiple remote and office-based shifts was chaotic and error-prone.",
      "Employees lacked a centralized platform to view tax documents, apply for leaves, or update personal information."
    ],
    solutions: [
      "Developed a custom payroll engine capable of handling automated tax deductions, allowances, bonuses, and statutory compliances.",
      "Integrated biometric and mobile check-in systems to automatically sync real-time attendance logs.",
      "Created an intuitive Employee Self-Service (ESS) portal for instant payslip downloads, expense claims, and leave management."
    ],
    benefits: [
      "Reduced monthly payroll processing time from 5 days down to a single afternoon.",
      "Achieved 100% compliance accuracy with regional tax laws and deduction guidelines.",
      "Boosted employee engagement and transparency through the mobile-friendly self-service portal."
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "Tailwind CSS"
    ],
    metrics: [
      {
        label: "Faster Payroll",
        value: "90%"
      },
      {
        label: "Calculation Error",
        value: "0%"
      },
      {
        label: "Adoption Rate",
        value: "98%"
      }
    ]
  },

  {
    id: 6,
    slug: "factory-operations-management",
    title: "Factory Operations Management Platform",
    shortTitle: "Factory Operations",
    category: "Manufacturing",
    industry: "Manufacturing",
    featured: true,
    featuredImage: factory,
    thumbnail: factory,
    company: "Confidential Client",
    duration: "9 Months",
    year: "2025",
    status: "Completed",
    seo: {
      title: "Factory Operations Management Platform | Case Study | Swap Infotech",
      description: "Industrial IoT-enabled factory operations management platform optimizing production lines, machine monitoring, and supply dispatch workflows.",
      keywords: [
        "Factory Automation Software",
        "Manufacturing Execution System",
        "Industrial IoT",
        "Production Line Optimization"
      ],
      canonical: "https://www.swapinfotech.com/case-studies/factory-operations-management",
      ogImage: "https://www.swapinfotech.com/images/case-studies/factory-og.webp",
      robots: "index, follow"
    },
    hero: {
      heading: "Optimizing Industrial Output with Smart Factory Operations Management",
      subHeading: "Real-time production monitoring, machine health diagnostics, and resource allocation for modern manufacturing plants."
    },
    overview: "A comprehensive Manufacturing Execution System (MES) designed to monitor shop floor output, track machinery performance metrics, and optimize raw material utilization in real-time.",
    businessVision: [
      "Provide plant managers with real-time operational visibility into every stage of the manufacturing assembly line.",
      "Minimize machine idle time and maximize overall equipment effectiveness (OEE).",
      "Enforce strict quality control checkpoints throughout the production cycle."
    ],
    problemStatement: [
      "Blind spots on the factory floor made it difficult to identify production bottlenecks promptly.",
      "Unscheduled machine failures brought entire assembly lines to a halt without warning.",
      "Manual production reporting led to delayed data analysis and inaccurate inventory forecasting."
    ],
    solutions: [
      "Built a centralized dashboard connecting shop floor sensor data directly to management workstations via IoT protocols.",
      "Implemented predictive alerts that notify technicians of anomalies in machine temperature and vibration before failure occurs.",
      "Streamlined dispatch and material movement tracking to ensure continuous workflow continuity."
    ],
    benefits: [
      "Increased overall plant productivity and throughput by 28%.",
      "Cut unexpected machine downtime in half through early IoT-based anomaly detection.",
      "Accelerated reporting cycles, enabling supervisors to resolve floor bottlenecks within minutes."
    ],
    technologies: [
      "Python",
      "Node.js",
      "React",
      "MQTT Protocol",
      "TimescaleDB",
      "AWS IoT"
    ],
    metrics: [
      {
        label: "Productivity Boost",
        value: "+28%"
      },
      {
        label: "Downtime Cut",
        value: "50%"
      },
      {
        label: "Real-time Sync",
        value: "100%"
      }
    ]
  },

  {
    id: 7,
    slug: "custom-product-configuration",
    title: "Custom Product Configuration Platform",
    shortTitle: "Product Customizer",
    category: "Food Industry",
    industry: "Bakery",
    featured: true,
    featuredImage: cake,
    thumbnail: cake,
    company: "Confidential Client",
    duration: "4 Months",
    year: "2024",
    status: "Completed",
    seo: {
      title: "Custom Product Configuration Platform | Case Study | Swap Infotech",
      description: "Interactive real-time 3D and 2D custom cake and baked goods configuration platform for commercial bakeries and e-commerce stores.",
      keywords: [
        "Product Configurator",
        "Bakery E-Commerce Software",
        "Custom Cake Ordering",
        "Visual Commerce Solution"
      ],
      canonical: "https://www.swapinfotech.com/case-studies/custom-product-configuration",
      ogImage: "https://www.swapinfotech.com/images/case-studies/cake-og.webp",
      robots: "index, follow"
    },
    hero: {
      heading: "Enabling Real-Time Visual Customization for Specialty Bakeries",
      subHeading: "Allowing customers to design custom cakes and baked goods with instant live previews and dynamic pricing."
    },
    overview: "An interactive visual product configuration web application built for specialty bakeries, enabling customers to design personalized cakes with real-time rendering and dynamic pricing calculations.",
    businessVision: [
      "Deliver an engaging e-commerce experience where customers can visualize custom orders before purchase.",
      "Automate recipe and ingredient calculation based on customer design parameters to streamline kitchen preparation.",
      "Reduce customer service overhead spent clarifying complex custom design requirements over phone calls."
    ],
    problemStatement: [
      "Taking custom orders via phone or messaging apps resulted in frequent miscommunications about design expectations and pricing.",
      "Bakers lacked an automated way to calculate ingredient requirements and pricing for unique custom designs.",
      "High abandonment rates occurred due to a lack of interactive visual aids on the legacy ordering website."
    ],
    solutions: [
      "Engineered an interactive 2D/3D visual customizer allowing users to modify shapes, tiers, toppings, color palettes, and custom text in real time.",
      "Linked custom design selections to a dynamic pricing engine that instantly updates quotes as options change.",
      "Generated automated specification sheets for bakery kitchen staff directly from finalized customer orders."
    ],
    benefits: [
      "Boosted online custom order conversion rates by 60% through visual engagement.",
      "Eliminated order errors and misunderstandings by giving customers a clear live preview.",
      "Saved hours of administrative phone correspondence by automating specifications directly for the kitchen."
    ],
    technologies: [
      "Three.js",
      "React",
      "Node.js",
      "MongoDB",
      "Tailwind CSS"
    ],
    metrics: [
      {
        label: "Conversion Boost",
        value: "+60%"
      },
      {
        label: "Near 0%",
        value: "Errors"
      },
      {
        label: "Real-Time",
        value: "Render"
      }
    ]
  },

  {
    id: 8,
    slug: "digital-pharma-information-portal",
    title: "Digital Pharma Information Portal",
    shortTitle: "Pharma Portal",
    category: "Healthcare",
    industry: "Healthcare",
    featured: true,
    featuredImage: pharma,
    thumbnail: pharma,
    company: "Confidential Client",
    duration: "6 Months",
    year: "2025",
    status: "Completed",
    seo: {
      title: "Digital Pharma Information Portal | Case Study | Swap Infotech",
      description: "Secure, compliant digital pharmaceutical information portal providing medical professionals with instant drug data, clinical guides, and research updates.",
      keywords: [
        "Pharma Portal Development",
        "Healthcare Information System",
        "Medical Database Software",
        "Drug Directory Portal"
      ],
      canonical: "https://www.swapinfotech.com/case-studies/digital-pharma-information-portal",
      ogImage: "https://www.swapinfotech.com/images/case-studies/pharma-og.webp",
      robots: "index, follow"
    },
    hero: {
      heading: "Empowering Healthcare Professionals with a Secure Digital Pharma Portal",
      subHeading: "Delivering instant access to verified drug databases, clinical research guides, and regulatory compliance updates."
    },
    overview: "A secure, high-performance digital medical and pharmaceutical information portal built to provide doctors, pharmacists, and researchers with rapid access to verified drug data and clinical guidelines.",
    businessVision: [
      "Establish a centralized, trustworthy digital repository for comprehensive pharmaceutical and medical data.",
      "Ensure strict data security and compliance with healthcare data regulations (HIPAA/GDPR standards).",
      "Provide lightning-fast search capabilities across thousands of complex medical compounds and drug interactions."
    ],
    problemStatement: [
      "Medical professionals wasted valuable time sifting through unverified websites and cumbersome physical compendiums.",
      "Legacy pharmaceutical databases suffered from slow search response times and disorganized document categorizations.",
      "Ensuring strict role-based access for different tiers of medical staff was a significant security hurdle."
    ],
    solutions: [
      "Developed an advanced, indexed search engine capable of parsing complex pharmaceutical nomenclature in milliseconds.",
      "Implemented strict role-based access control (RBAC) and data encryption standards to protect sensitive medical publications.",
      "Created a clean, responsive layout optimized for quick reference on both desktop workstations and mobile devices during clinical rounds."
    ],
    benefits: [
      "Accelerated clinical research and verification workflows by cutting data retrieval time down to seconds.",
      "Achieved full regulatory compliance with secure data encryption and auditable user access logs.",
      "Improved professional adoption rates by 70% due to an intuitive interface and blazing-fast search speeds."
    ],
    technologies: [
      "Next.js",
      "Elasticsearch",
      "Node.js",
      "PostgreSQL",
      "AWS"
    ],
    metrics: [
      {
        label: "<100ms Search",
        value: "Speed"
      },
      {
        label: "Secure Access",
        value: "100%"
      },
      {
        label: "User Adoption",
        value: "+70%"
      }
    ]
  }
];

export default caseStudies;