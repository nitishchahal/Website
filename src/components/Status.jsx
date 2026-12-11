import React, { useRef, useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { HandHeart, FileText, Users, MonitorCog } from "lucide-react";

/* ---------------- YOUR ORIGINAL STATS DATA ---------------- */
const stats = [
  { icon: HandHeart, value: 250, suffix: "+", label: "Happy Clients" },
  { icon: FileText, value: 237, suffix: "+", label: "Ready Projects" },
  { icon: Users, value: 259, suffix: "+", label: "Active Clients" },
  { icon: MonitorCog, value: 283, suffix: "+", label: "Projects Done" },
];

/* ---------------- ANIMATED NUMBER ---------------- */
const AnimatedNumber = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const motionValue = useSpring(0, { stiffness: 60, damping: 20 });
  const rounded = useTransform(motionValue, (latest) =>
    Math.floor(latest).toLocaleString() // Adds clean comma formatting (e.g., 2,500)
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          motionValue.set(value);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, motionValue]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
};

/* ---------------- MAIN COMPONENT ---------------- */
const StatsSection = () => {
  return (
    <section className="bg-[#030712] text-white py-24 px-6 select-none">
      
      {/* HEADER BLOCK (Styles matched to image_01cb48.png) */}
      <div className="max-w-7xl mx-auto text-center space-y-4 mb-24">
        
        {/* TOP SUB-TAG */}
        <div className="flex items-center justify-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-blue-500">
          <span>—</span>
          <span>Proven Impact</span>
          <span>—</span>
        </div>

        {/* HEADLINE */}
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
          By The <span className="text-blue-500">Numbers.</span>
        </h2>

        {/* SUBTITLE */}
        <p className="text-sm md:text-base text-gray-400 font-medium max-w-xl mx-auto tracking-wide">
          Trusted by companies building high-performing engineering teams.
        </p>
      </div>

      {/* 4-COLUMN ROW LAYOUT */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-y-16 gap-x-8 lg:gap-x-4">
        {stats.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="relative flex flex-col items-center justify-center text-center px-4 group"
          >
            {/* OPTIONAL MINI HOVER ICON (Keeps layout clean like the image while preserving lucide icons) */}
            <div className="mb-4 text-gray-600 group-hover:text-blue-400 transition-colors duration-300">
              <item.icon size={20} strokeWidth={1.5} />
            </div>

            {/* BIG STAT NUMBER */}
            <h3 className="text-5xl md:text-6xl font-black tracking-tight mb-2 text-gray-100">
              <AnimatedNumber value={item.value} suffix={item.suffix} />
            </h3>
            
            {/* LABEL */}
            <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-[0.2em] max-w-[180px]">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;