import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { LazyMotion, domAnimation, m, AnimatePresence } from "framer-motion";

import {
  FaBrain,
  FaMicrochip,
  FaCloud,
  FaDatabase,
  FaServer,
  FaDocker,
  FaReact,
  FaNodeJs,
  FaPython,
  FaAws,
  FaCodeBranch,
} from "react-icons/fa6";

// Assets
import img2 from "../Assets/Images/image58.webp";

// ✨ Static Data Kept Outside Component Core
const SLIDES = [
 {
    highlight: "Next-Gen Platforms",
    gradient: "from-[#6366f1] via-[#a855f7] to-[#ec4899]", 
    glow: "radial-gradient(circle at 30% 30%, rgba(99, 102, 241, 0.04) 0%, rgba(248, 250, 252, 0) 70%)",
    accentMuted: "rgba(99, 102, 241, 0.03)", 
    accentSolid: "#6366f1",
    pulseColor: "bg-indigo-600",
    pulsePing: "bg-indigo-400",
    icons: [
      { Icon: FaBrain, name: "Neural Nets", x: 12, y: 25, size: 28 },
{ Icon: FaBrain, name: "OpenAI API", x: 82, y: 20, size: 32 },      { Icon: FaMicrochip, name: "Hardware Acceleration", x: 20, y: 75, size: 24 }, 
{ Icon: FaBrain, name: "TensorFlow", x: 78, y: 70, size: 30 },      { Icon: FaBrain, name: "Biometrics AI", x: 88, y: 45, size: 26 },
      { Icon: FaMicrochip, name: "Mesh Models", x: 15, y: 45, size: 24 }
    ]
  },
  {
    highlight: "Cloud Infrastructure",
    gradient: "from-[#2563eb] via-[#0d9488] to-[#16a34a]", 
    glow: "radial-gradient(circle at 70% 40%, rgba(37, 99, 235, 0.03) 0%, rgba(248, 250, 252, 0) 70%)",
    accentMuted: "rgba(37, 99, 235, 0.03)", 
    accentSolid: "#2563eb",
    pulseColor: "bg-blue-600",
    pulsePing: "bg-blue-400",
    icons: [
      { Icon: FaCloud, name: "Cloud Compute", x: 15, y: 20, size: 32 },
{ Icon: FaCloud, name: "Kubernetes", x: 85, y: 25, size: 30 },      { Icon: FaDocker, name: "Docker Containers", x: 10, y: 65, size: 28 },
{ Icon: FaAws, name: "AWS Cloud", x: 75, y: 75, size: 34 },      { Icon: FaServer, name: "Bare Metal Servers", x: 88, y: 50, size: 24 },
      { Icon: FaDatabase, name: "Distributed DB", x: 25, y: 45, size: 22 }
    ]
  },
  {
    highlight: "Custom Platforms",
    gradient: "from-[#ea580c] via-[#e11d48] to-[#be185d]", 
    glow: "radial-gradient(circle at 40% 60%, rgba(234, 88, 12, 0.03) 0%, rgba(248, 250, 252, 0) 70%)",
    accentMuted: "rgba(234, 88, 12, 0.03)", 
    accentSolid: "#ea580c",
    pulseColor: "bg-orange-600",
    pulsePing: "bg-orange-400",
    icons: [
      { Icon: FaReact, name: "React Architecture", x: 18, y: 30, size: 30 },
      { Icon: FaNodeJs, name: "Node Runtime", x: 80, y: 15, size: 32 },
{ Icon: FaMicrochip, name: "TypeScript Core", x: 12, y: 70, size: 24 },      { Icon: FaDatabase, name: "GraphQL Engine", x: 82, y: 65, size: 28 },
      { Icon: FaCodeBranch, name: "CI/CD Git Pipelines", x: 85, y: 40, size: 26 },
      { Icon: FaPython, name: "Python Engines", x: 22, y: 55, size: 26 }
    ]
  }
];

const STATIC_TRIANGLES = [
  [[15, 20], [28, 15], [22, 45]], [[28, 15], [40, 25], [22, 45]],
  [[40, 25], [48, 12], [58, 32]], [[40, 25], [58, 32], [42, 55]],
  [[58, 32], [72, 18], [82, 40]], [[58, 32], [82, 40], [68, 62]],
  [[82, 40], [95, 25], [88, 68]], [[12, 58], [25, 50], [20, 80]],
  [[25, 50], [38, 68], [20, 80]], [[38, 68], [52, 60], [45, 88]],
  [[52, 60], [68, 72], [58, 92]], [[68, 72], [85, 58], [78, 85]]
];

const getRandomInitialVariant = (index) => {
  const angles = [25, 70, 115, 160, 205, 250, 295, 340];
  const angle = angles[index % angles.length] * (Math.PI / 180);
  const distance = 35; 
  
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    opacity: 0,
    scale: 0.9
  };
};

const Hero = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [domReady, setDomReady] = useState(false);

  // Fix 1 & 10: Delay background elements to let layout blocks handle LCP immediately
  useEffect(() => {
    const readyTimeout = setTimeout(() => {
      setDomReady(true);
    }, 1000);
    return () => clearTimeout(readyTimeout);
  }, []);

  // Fix 4: Safely launch slider cycle interval after brief context absorption gap
  useEffect(() => {
    const delayLaunch = setTimeout(() => {
      const interval = setInterval(() => {
        setCurrent((prev) => (prev + 1) % SLIDES.length);
      }, 4500);
      return () => clearInterval(interval);
    }, 3000);

    return () => clearTimeout(delayLaunch);
  }, []);

  const currentSlide = SLIDES[current]; // Fix 5: Access current slider reference cleanly

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="hero-section"
        className="relative w-full min-h-screen bg-[#f8fafc] overflow-hidden flex items-center justify-center select-none"
      >
        {/* 🏙️ LAYER 1: ULTRA-LIGHT ACCENT CONSTELLATION MESH */}
        {domReady && (
          <div className="absolute inset-0 z-10 pointer-events-none opacity-[0.6] mix-blend-multiply">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id="premium-dark-ink" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" stopOpacity="0.18" />
                  <stop offset="60%" stopColor="#475569" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.01" />
                </linearGradient>
              </defs>
              
              {STATIC_TRIANGLES.map((points, idx) => {
                const initialSetup = getRandomInitialVariant(idx);
                const phaseShiftX = Math.sin(idx * 0.5) * 0.6;
                const phaseShiftY = Math.cos(idx * 0.5) * 0.6;

                return (
                  <m.g 
                    key={idx}
                    initial={initialSetup}
                    animate={{ 
                      x: [initialSetup.x, 0, phaseShiftX, -phaseShiftX, phaseShiftX],
                      y: [initialSetup.y, 0, phaseShiftY, phaseShiftY * -0.5, phaseShiftY],
                      opacity: 1, 
                      scale: 1 
                    }}
                    transition={{
                      x: { 
                        type: "tween", 
                        times: [0, 0.2, 0.4, 0.7, 1],
                        duration: 35, // Fix 7: Eased up loop calculations
                        repeat: Infinity, 
                        repeatType: "mirror", 
                        ease: [0.16, 1, 0.3, 1] 
                      },
                      y: { 
                        type: "tween", 
                        times: [0, 0.2, 0.5, 0.8, 1],
                        duration: 40, // Fix 7: Extended animation timeline loop
                        repeat: Infinity, 
                        repeatType: "mirror", 
                        ease: [0.16, 1, 0.3, 1] 
                      },
                      opacity: { duration: 1.8, ease: "easeOut", delay: idx * 0.02 },
                      scale: { duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: idx * 0.02 }
                    }}
                  >
                    <polygon
                      points={`${points[0][0]},${points[0][1]} ${points[1][0]},${points[1][1]} ${points[2][0]},${points[2][1]}`}
                      fill={currentSlide.accentMuted}
                      stroke="url(#premium-dark-ink)"
                      strokeWidth="0.24"
                      className="transition-colors duration-1000 ease-in-out"
                    />
                    <circle cx={points[0][0]} cy={points[0][1]} r="0.25" fill="#1e293b" opacity="0.25" />
                    <circle 
                      cx={points[1][0]} 
                      cy={points[1][1]} 
                      r="0.25" 
                      fill={currentSlide.accentSolid} 
                      opacity="0.2" 
                      className="transition-colors duration-1000 ease-in-out"
                    />
                    <circle cx={points[2][0]} cy={points[2][1]} r="0.25" fill="#475569" opacity="0.2" />
                  </m.g>
                );
              })}
            </svg>
            <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc] via-transparent to-[#f8fafc]/40" />
          </div>
        )}

        {/* 🚀 LAYER 1.5: CREATIVE FLOATING TECH ICONS */}
        {/* Fix 2: Explicitly hidden on small breakpoints via hidden lg:block wrapper condition */}
        {domReady && (
          <div className="absolute inset-0 z-20 overflow-hidden hidden lg:block">
            <AnimatePresence mode="wait">
              <m.div
                key={current}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 w-full h-full"
              >
                {currentSlide.icons.map(({ Icon, name, x, y, size }, index) => {
                  const driftX = (index % 2 === 0 ? 1 : -1) * 12;
                  const driftY = (index % 3 === 0 ? -1 : 1) * 15;
                  const rotateDir = index % 2 === 0 ? 360 : -360;

                  return (
                    <m.div
                      key={index}
                      style={{
                        position: "absolute",
                        left: `${x}%`,
                        top: `${y}%`,
                        color: currentSlide.accentSolid,
                      }}
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{
                        scale: [1, 1.04, 0.96, 1],
                        opacity: [0.15, 0.28, 0.18, 0.15],
                        x: [0, driftX, -driftX * 0.5, 0],
                        y: [0, driftY, -driftY * 0.3, 0],
                        rotate: [0, rotateDir * 0.05, rotateDir * -0.02, 0]
                      }}
                      whileHover={{ 
                        scale: 1.12, 
                        opacity: 1, 
                        zIndex: 50,
                        transition: { duration: 0.2, ease: "easeOut" }
                      }}
                      transition={{
                        opacity: { duration: 1.2, ease: "easeOut" },
                        scale: { duration: 1.2, ease: "easeOut" },
                        x: { duration: 24 + index * 2, repeat: Infinity, ease: "easeInOut" },
                        y: { duration: 28 + index * 2, repeat: Infinity, ease: "easeInOut" },
                        rotate: { duration: 32 + index * 3, repeat: Infinity, ease: "easeInOut" }
                      }}
                      className="group/icon cursor-pointer backdrop-blur-[1px] p-2.5 rounded-xl border border-slate-900/[0.04] bg-white/[0.4] hover:bg-white hover:shadow-xl hover:shadow-slate-900/5 transition-colors duration-300 flex items-center justify-center relative"
                    >
                      <Icon size={size} />
                      <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover/icon:opacity-100 translate-y-1 group-hover/icon:translate-y-0 transition-all duration-200 ease-out whitespace-nowrap bg-slate-950 text-white text-[10px] tracking-wider font-semibold py-1 px-2.5 rounded-md shadow-md">
                        {name}
                  </div>
                    </m.div>
                  );
                })}
              </m.div>
            </AnimatePresence>
          </div>
        )}

        {/* 🔮 LAYER 2: INTERPOLATED IMMERSIVE LIGHT ACCENTS */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none transition-all duration-1000 ease-in-out mix-blend-multiply"
          style={{ backgroundImage: currentSlide.glow }}
        />

        {/* 🖼️ LAYER 3: GRAPHIC ELEMENT — Fix 6: Optimized Layout Hooks */}
        <img
          src={img2}
          alt=""
          width="380"
          height="400"
          loading="eager"
          fetchpriority="high"
          decoding="sync"
          className="absolute top-0 left-0 z-20 pointer-events-none opacity-[0.03] mix-blend-darken w-[40%] sm:w-[25%] max-w-[380px]"
          aria-hidden="true"
        />

        {/* 🏢 LAYER 4: MAIN HEADLINE INTERFACE CONTAINER */}
        <div className="relative z-30 w-full max-w-[1440px] mx-auto px-4 sm:px-12 lg:px-20 py-24 text-center flex flex-col items-center pointer-events-none">
          <div className="pointer-events-auto flex flex-col items-center w-full">
            
            {/* Dynamic Premium Capsule Kicker */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-900/[0.06] bg-slate-900/[0.02] mb-8 transition-colors duration-1000">
              <span className="relative flex h-2 w-2">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 transition-colors duration-1000 ${currentSlide.pulsePing}`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 transition-colors duration-1000 ${currentSlide.pulseColor}`}></span>
              </span>
              <span className="text-slate-900/60 font-semibold tracking-widest text-[10px] md:text-xs uppercase">
                Enterprise Digital Engineering
              </span>
            </div>

            {/* H1 Header */}
            <h1 className="text-slate-950 font-black tracking-tight text-[28px] xs:text-[34px] sm:text-[52px] md:text-7xl lg:text-8xl leading-[1.2] max-w-[1100px] mb-8 drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)] flex flex-col items-center justify-center w-full">
              <span>Architecting High-Scale</span>
              
              <div className="w-1.5rem flex items-center justify-center pt-2 pb-2 min-h-[1.2em]">
                {/* Fix 3: Keep AnimatePresence lightweight and highly focused */}
                <AnimatePresence mode="wait">
                  <m.span
                    key={current}
                    initial={{ opacity: 0, y: 8, filter: "blur(2px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, filter: "blur(2px)" }}
                    transition={{ duration: 0.3, ease: "easeOut" }} 
                    className={`inline-block w-full text-transparent bg-clip-text bg-gradient-to-r ${currentSlide.gradient} leading-tight py-1 whitespace-nowrap text-[28px] xs:text-[34px] sm:text-[52px] md:text-7xl lg:text-8xl font-black`}
                  >
                    {currentSlide.highlight}
                  </m.span>
                </AnimatePresence>
              </div>
            </h1>

            {/* Editorial Description */}
            <p className="text-slate-600 text-base sm:text-lg md:text-xl font-normal max-w-[640px] mb-12 leading-relaxed tracking-wide drop-shadow-[0_1px_0px_rgba(255,255,255,0.5)]">
              We help startups and global enterprises design, scale, and launch bleeding-edge software ecosystems optimized for performance.
            </p>

            {/* CTA Controls */}
            <div className="flex flex-col lg:flex-row items-center gap-5 w-full lg:w-auto mt-4">
             <button
  onClick={() => navigate("/contact")}
  className="group/btn relative w-full lg:w-auto px-8 py-4 text-sm font-bold tracking-wide rounded-full text-white bg-slate-950 hover:bg-white hover:text-slate-950 border border-transparent hover:border-slate-950/10 transition-all duration-300 active:scale-[0.97] overflow-hidden shadow-[0_0_0_1px_rgba(15,23,42,0.1),0_10px_30px_-10px_rgba(15,23,42,0.3)] hover:shadow-[0_20px_40px_-15px_rgba(15,23,42,0.4)]"
>
  {/* Shimmer Effect */}
  <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.06),transparent)] bg-[length:200%_100%] animate-[shimmer_3s_infinite] pointer-events-none" />
  
  {/* Slide Gradient Blur Effect (Optional: you might want to remove or tweak this if it interferes with the clean white hover look) */}
  <div 
    className={`absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500 blur-md mix-blend-screen pointer-events-none bg-gradient-to-r ${currentSlide.gradient}`}
    style={{ transform: "scale(1.05)" }}
  />

  <span className="relative z-10 flex items-center justify-center gap-2">
    Book Consultation
    <svg 
      className="w-4 h-4 transform transition-transform duration-300 ease-out group-hover/btn:translate-x-1" 
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor" 
      strokeWidth="2.5"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  </span>
</button>

              {/* Social Media Row for Mobile/Tablet */}
              <div className="flex lg:hidden items-center justify-center gap-6 mt-3 lg:mt-0">
                {/* Facebook */}
                <a 
                  href="https://www.facebook.com/people/Swap-infotech/100066922226810/#" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white border border-slate-200 rounded-full text-slate-600 hover:text-blue-600 shadow-sm transition-all active:scale-95 flex items-center justify-center"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                  </svg>
                </a>

                {/* LinkedIn */}
                <a 
                  href="https://www.linkedin.com/company/swapinfotechprivatelimited/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white border border-slate-200 rounded-full text-slate-600 hover:text-blue-700 shadow-sm transition-all active:scale-95 flex items-center justify-center"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
                  </svg>
                </a>

                {/* YouTube */}
                <a 
                  href="https://youtube.com/shorts/_taVXc316oA?si=ZVmF2gRa-3LThnRK" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white border border-slate-200 rounded-full text-slate-600 hover:text-red-600 shadow-sm transition-all active:scale-95 flex items-center justify-center"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93 .502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
};

export default Hero;