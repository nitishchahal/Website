import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Assets
import bg1 from "../Assets/Images/Stats1.webp";
import bg2 from "../Assets/Images/Stats2.webp";
import bg3 from "../Assets/Images/Stats3.webp";
import bg4 from "../Assets/Images/Stats4.webp";
import bg5 from "../Assets/Images/Stats5.webp";
import bg6 from "../Assets/Images/Stats2.webp";

const Stats = () => {
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      if (desktop && hoveredIndex === null) setHoveredIndex(0);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [hoveredIndex]);

  const statsData = [
    { 
      id: "01", 
      title: "Intelligent Platforms", 
      desc: "Deploy proprietary machine learning engines and LLM integrations built to automate high-volume workflows and uncover predictive intelligence.", 
      bg: bg1, 
      accent: "#3b82f6" 
    },
    { 
      id: "02", 
      title: "High-Scale Backend Systems", 
      desc: "Architect bulletproof, mission-critical server environments optimized for massive concurrent traffic, zero downtime, and seamless data orchestration.", 
      bg: bg2, 
      accent: "#8b5cf6" 
    },
    { 
      id: "03", 
      title: "Premium User Interfaces", 
      desc: "Deliver incredibly fast, visually stunning, and highly intuitive consumer-grade web experiences built to maximize conversion and engagement.", 
      bg: bg3, 
      accent: "#06b6d4" 
    },
    { 
      id: "04", 
      title: "Cloud Infrastructure", 
      desc: "Migrate and optimize secure, multi-region cloud setups utilizing containerized networks that dramatically reduce ongoing compute overhead.", 
      bg: bg4, 
      accent: "#10b981" 
    },
    { 
      id: "05", 
      title: "Native Mobile Engineering", 
      desc: "Launch high-performance iOS and Android applications with fluid gesture control, offline functionality, and unified code efficiency.", 
      bg: bg5, 
      accent: "#f43f5e" 
    },
    { 
      id: "06", 
      title: "Distributed Data Architectures", 
      desc: "Design lightning-fast database clusters engineered for real-time streaming, rigorous security compliance, and effortless petabyte-scale growth.", 
      bg: bg6, 
      accent: "#f59e0b" 
    },
  ];

  return (
    <section className="w-full bg-[#f1f5f9] py-12 md:py-24 overflow-hidden">
      {/* Optional: You can also increase max-w-[1200px] to max-w-[1300px] here if you want the whole section wider */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div 
          className="flex flex-col lg:flex-row gap-3 h-auto lg:h-[400px]"
          onMouseLeave={() => isDesktop && setHoveredIndex(0)}
        >
          {statsData.map((stat, index) => {
            const isActive = hoveredIndex === index;

            return (
              <motion.div
                key={stat.id}
                onMouseEnter={() => isDesktop && setHoveredIndex(index)}
                onClick={() => !isDesktop && setHoveredIndex(isActive ? null : index)}
                animate={{
                  // --- IMPROVED WIDTH RATIO HERE ---
                  // Active gets 4 parts, Idle gets 1.3 parts (Makes idle cards wider)
                  flex: isDesktop ? (isActive ? 4 : 1.3) : 1,
                  height: !isDesktop ? (isActive ? "320px" : "110px") : "100%",
                }}
                transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
                className="relative overflow-hidden rounded-[2.5rem] cursor-pointer bg-[#0c0e12] shadow-2xl flex flex-col"
              >
                {/* Background Image & Overlays */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={stat.bg}
                    alt=""
                    className={`w-full h-full object-cover transition-opacity duration-700 ${isActive ? 'opacity-70' : 'opacity-50'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#0c0e12]/60 via-transparent to-[#0c0e12]/90" />
                </div>

                {/* Top Content (ID & Title) */}
                <div className={`relative z-10 px-4 py-8 md:p-8 flex flex-col transition-all duration-300 ${isActive ? 'items-start' : 'items-center'}`}>
                  <span className={`text-4xl font-black italic mb-2 ${isActive ? "text-white" : "text-white/80"}`}>
                    {stat.id}
                  </span>
                  
                  {/* --- IMPROVED MAX-WIDTH HERE --- */}
                  <h3 className={`font-bold uppercase text-white transition-all duration-500
                    ${isActive 
                      ? "text-2xl text-left tracking-tight" 
                      : "text-[12px] lg:text-[13px] text-center max-w-[130px] leading-tight tracking-normal whitespace-normal break-words"
                    }
                  `}>
                    {stat.title}
                  </h3>
                </div>

                {/* Bottom Content (Accent & Description) */}
                <div className="relative z-10 mt-auto p-8 pt-0 flex flex-col items-start">
                  <motion.div 
                    animate={{ width: isActive ? "50px" : "25px", backgroundColor: stat.accent }}
                    className="h-[4px] mb-4 rounded-full"
                  />
                  
                  <AnimatePresence>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-sm md:text-base text-slate-300 leading-relaxed max-w-[90%]"
                      >
                        {stat.desc}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;