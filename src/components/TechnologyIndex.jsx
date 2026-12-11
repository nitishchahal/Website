import React, { useState, useEffect, useRef } from "react";
import { motion, animate, useInView } from "framer-motion";
import { Monitor, MessageSquare, ShieldCheck, Zap } from "lucide-react";

// Assets
import teamImg from "../Assets/Images/TechHero2.webp";
import accentOverlay from "../Assets/Images/image57.png";
import worldMapBg from "../Assets/Images/h1-bg05.png";

/* ---------- PRO MOTION VARIANTS ---------- */
const containerStagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const fadeUpPro = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ---------- HELPER: PERCENTAGE COUNTER ---------- */
const StatCounter = ({ to }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, to, {
        duration: 2,
        onUpdate: (value) => setCount(Math.round(value)),
      });
      return () => controls.stop();
    }
  }, [isInView, to]);

  return <span ref={ref}>{count}%</span>;
};

/* ---------- SUB-COMPONENT: FEATURE ICON ---------- */
const FeatureIcon = ({ icon, title, desc }) => (
  <motion.div variants={fadeUpPro} className="flex items-start gap-3 group w-full">

    <div className="bg-surface p-2 rounded-2xl shadow-xl shadow-indigoBg border border-borderLight group-hover:bg-indigoPrimary transition-all duration-500 shrink-0">
      <div className="text-indigoPrimary group-hover:text-white transition-colors duration-500">
        {React.cloneElement(icon, { size: 24 })}
      </div>
    </div>
    <div>
      <h4 className="font-black text-sm text-textPrimary uppercase tracking-tight mb-1">
        {title}
      </h4>
      <p className="text-textSoft text-[16px] break-words">
{desc}</p>
    </div>
  </motion.div>
);

const TechnologyIndex = () => {
  const skills = [
    { label: "IT MANAGEMENT", percentage: 85, icon: <Zap size={14} /> },
    { label: "DATA SECURITY", percentage: 75, icon: <ShieldCheck size={14} /> },
    { label: "TECHNOLOGY SOLUTION", percentage: 90, icon: <Monitor size={14} /> },
  ];

  return (
    <section className="relative w-full  font-sans overflow-hidden ">
      <div className="relative flex flex-col lg:flex-row items-center min-h-[700px] ">

        {/* LEFT: VISUAL COLLAGE */}
        <div className="relative w-full lg:w-[45%] h-[500px] lg:h-[700px] overflow-hidden">
          <motion.div
            initial={{ scale: 1.2, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            viewport={{ once: true }}
            className="absolute inset-0 h-full w-full"
          >
            <img
              src={teamImg}
              className="w-full h-full object-cover z-0"
              alt="Team"
            />
            <img
              src={accentOverlay}
              className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay z-10"
              alt=""
            />
            <div className="absolute inset-0 bg-gradient-to-r from-inkSoft/40 via-transparent to-transparent z-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent z-20" />
          </motion.div>

          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-4 right-4 bg-surface/10 backdrop-blur-xl border border-surface/20 p-6 rounded-2xl z-30 hidden lg:block shadow-2xl"
          >
            <p className="text-white text-4xl font-black tracking-tighter">25+</p>
            <p className="text-white/70 text-[10px] uppercase font-bold tracking-widest leading-none">
              Global Tech <br /> Deployments
            </p>
          </motion.div>
        </div>

        {/* RIGHT: CONTENT */}
      <motion.div
  variants={containerStagger}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, margin: "-100px" }}
  className="relative z-20 w-full lg:w-[55%] px-6 lg:px-16 py-16 overflow-hidden"
>

          <motion.div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-brand rounded-sm rotate-45" />
            <span className="text-brand text-xs font-black uppercase tracking-[0.2em]">
              Innovation Index
            </span>
          </motion.div>

          <motion.h2 className="text-textPrimary text-4xl lg:text-6xl font-black leading-[1.1] mb-10 tracking-tight">
            Excellence in Every <br />
            <span className="text-transparent bg-clip-text bg-brand-text">
              Technology Layer
            </span>
          </motion.h2>

          {/* Icons */}
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10 w-full">

            <FeatureIcon
              icon={<Monitor />}
              title="Modern Systems"
              desc="Next-gen infrastructure built for scale."
            />
            <FeatureIcon
              icon={<MessageSquare />}
              title="Expert Support"
              desc="Consultants ready whenever you need."
            />
          </div>

          {/* Progress Bars */}
         <div className="space-y-8 w-full max-w-full mb-12 xl:w-[95%] 2xl:w-[80%]lg:w-[90%]">

            {skills.map((skill, index) => (
              <motion.div key={index} variants={fadeUpPro} className="w-full">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-indigoPrimary">{skill.icon}</span>
                    <span className="text-[11px] font-black text-textPrimary tracking-wider uppercase">
                      {skill.label}
                    </span>
                  </div>
                  <span className="text-xs font-black text-indigoPrimary">
                    <StatCounter to={skill.percentage} />
                  </span>
                </div>

                <div className="relative w-full h-[6px] bg-surfaceMuted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute h-full bg-gradient-to-r from-indigoPrimary to-blueBright rounded-full"
                  >
                    <motion.div
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p className="text-textSoft text-m leading-relaxed max-w-lg italic">
            Transforming complex business risks into strategic digital advantages
            through automated security and elite management protocols.
          </motion.p>
        </motion.div>
      </div>

      {/* World Map */}
      <motion.img
        src={worldMapBg}
        alt=""
        style={{ opacity: 0.15 }}
        animate={{ x: [0, 20, 0], y: [0, 10, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-20 -right-20 w-[60%] lg:w-[40%] pointer-events-none grayscale"
      />
    </section>
  );
};

export default TechnologyIndex;
