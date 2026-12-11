import React, { useRef } from "react";
import { Link } from "react-router-dom"; // Essential for navigation
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ChevronRight } from "lucide-react"; // Refined separator icon

const PageHero = ({
  bgImage,
  breadcrumb = "HOME",
  title = "Page Title",
}) => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Smooth out the parallax with Spring physics
  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  
  const bgY = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "20%"]), springConfig);
  const bgScale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 1.1]), springConfig);
  const shapeY = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "40%"]), springConfig);
  const shapeX = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]), springConfig);
  const textY = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "60%"]), springConfig);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative w-full h-[70vh] min-h-[500px] overflow-hidden bg-slate-950 pt-18 "
    >
      {/* 1. Cinematic Parallax Background */}
      <motion.div 
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <img
          src={bgImage}
          alt={title}
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0e12]/90 via-[#0c0e12]/40 to-[#0c0e12]" />
      </motion.div>

      {/* 2. Multi-layered Pro Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1b3a]/60 via-[#0b1b3a]/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/40 to-transparent" />

      {/* 3. Enhanced Glassmorphic Diagonal Shape */}
      {/* <motion.div
        style={{ y: shapeY, x: shapeX }}
        className="absolute top-0 left-0 h-[120%] w-[45%] bg-gradient-to-br from-blue-600/20 via-blue-500/10 to-transparent backdrop-blur-[2px] clip-diagonal border-r border-white/5 shadow-2xl"
      /> */}

      {/* 4. Content Layer */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <motion.div 
          style={{ y: textY, opacity: textOpacity }}
          className="text-center px-6 max-w-5xl"
        >
          {/* INTERACTIVE BREADCRUMB LOGIC */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.5em] flex items-center gap-2">
              {breadcrumb.split('/').map((item, i, arr) => {
                const isHome = item.trim().toUpperCase() === "HOME";
                const isLast = i === arr.length - 1;

                return (
                  <React.Fragment key={i}>
                    {isHome ? (
                      <Link 
                        to="/" 
                        className="text-white hover:text-blue-400 transition-colors duration-300 cursor-pointer underline-offset-4"
                      >
                        {item.trim()}
                      </Link>
                    ) : (
                      <span className={isLast ? "text-blue-400" : "text-white"}>
                        {item.trim()}
                      </span>
                    )}
                    {!isLast && <ChevronRight size={10} className="text-white opacity-40" />}
                  </React.Fragment>
                );
              })}
            </span>
          </motion.div>

          {/* Agency-Grade Typography */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-white font-black text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.95] drop-shadow-2xl"
          >
            {title}
          </motion.h1>

          {/* Bottom Accent Line */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "60px" }}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-1.5 bg-blue-600 mx-auto mt-10 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.6)]"
          />
        </motion.div>
      </div>

      {/* 5. Bottom Vignette for seamless content merging */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-950 to-transparent z-20 pointer-events-none" />
    </section>
  );
};

export default PageHero;