import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import {
  Calendar, Briefcase, DollarSign,
  Users, MessageSquare, HelpCircle, Globe, Hexagon
} from "lucide-react";

const pagesData = [
  { title: "Appointment", desc: "Synchronize temporal coordinates with our architects.", icon: Calendar, path: "/appointment", color: "#6366f1" },
  { title: "Projects", desc: "Manifestations of realized possibilities.", icon: Briefcase, path: "/projects", color: "#a855f7" },
  { title: "Our Pricing", desc: "Energy exchange protocols for expansion.", icon: DollarSign, path: "/pricing", color: "#ec4899" },
  { title: "Our Team", desc: "Higher-dimensional entities in disguise.", icon: Users, path: "/team", color: "#06b6d4" },
  { title: "Testimonial", desc: "Echoes of satisfaction from the void.", icon: MessageSquare, path: "/testimonial", color: "#f59e0b" },
  { title: "FAQ", desc: "Deciphering the fundamental constants.", icon: HelpCircle, path: "/faq", color: "#10b981" },
];

const Pages = () => {
  const navigate = useNavigate();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen bg-[#050505] text-white overflow-hidden selection:bg-indigo-500 cursor-none pt-24">
      
      {/* GAMIFIED CURSOR: CROSSHAIR */}
      <motion.div 
        style={{ x: mouseX, y: mouseY }}
        className="fixed top-0 left-0 w-12 h-12 -ml-6 -mt-6 border border-indigo-500/50 rounded-full z-[999] pointer-events-none flex items-center justify-center"
      >
        <div className="w-1 h-1 bg-indigo-400 rounded-full" />
        <div className="absolute w-4 h-[1px] bg-indigo-500/50 left-0" />
        <div className="absolute w-4 h-[1px] bg-indigo-500/50 right-0" />
        <div className="absolute h-4 w-[1px] bg-indigo-500/50 top-0" />
        <div className="absolute h-4 w-[1px] bg-indigo-500/50 bottom-0" />
      </motion.div>

      {/* BACKGROUND ASSETS: THE GLOBE & SHAPES */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Floating 3D Globe Asset */}
        <div className="absolute -right-20 -top-20 w-[600px] h-[600px] opacity-20">
            <div className="globe-container w-full h-full rounded-full border border-indigo-500/30 animate-spin-slow" />
        </div>
        
        {/* Decorative Hex Grid */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 py-20">
        <header className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="relative">
            <motion.div 
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-4 mb-4"
            >
              <div className="h-[1px] w-12 bg-indigo-500" />
              <span className="text-xs font-mono tracking-widest text-indigo-400 uppercase">System.Initialize()</span>
            </motion.div>
            <h1 className="text-[10vw] md:text-[8vw] font-black leading-none tracking-tighter uppercase italic">
              Level <span className="text-transparent stroke-text">UP</span>
            </h1>
          </div>
          
          <div className="text-right font-mono text-[10px] text-slate-500 bg-slate-900/50 p-4 border-r-2 border-indigo-500">
             <p>CORE_TEMP: OPTIMAL</p>
             <p>NETWORK: ENCRYPTED</p>
             <p>LATENCY: 0.002ms</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pagesData.map((item, i) => (
            <GameCard key={i} item={item} index={i} navigate={navigate} />
          ))}
        </div>
      </div>

      <style jsx>{`
        .stroke-text { -webkit-text-stroke: 1px #6366f1; }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spin-slow 60s linear infinite; }
        .globe-container {
            background: radial-gradient(circle at center, transparent 0%, transparent 70%, #6366f1 100%);
            box-shadow: inset 0 0 50px #6366f133;
        }
      `}</style>
    </section>
  );
};

const GameCard = ({ item, index, navigate }) => {
  const Icon = item.icon;
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Tilt effect logic
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      onClick={() => navigate(item.path)}
      className="group relative h-[400px] bg-slate-900/40 border border-slate-800 backdrop-blur-sm p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-indigo-500/50"
    >
      {/* SCANLINE EFFECT */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent h-20 w-full -translate-y-full group-hover:animate-scan" />

      {/* CARD HUD ELEMENTS */}
      <div className="absolute top-0 left-0 p-2 opacity-30">
        <Hexagon size={12} className="text-indigo-400" />
      </div>

      <div className="relative z-10" style={{ transform: "translateZ(50px)" }}>
        <div className="mb-8 w-14 h-14 bg-black border border-slate-700 rounded-lg flex items-center justify-center group-hover:bg-indigo-600 transition-colors duration-500">
           <Icon size={28} className="text-indigo-400 group-hover:text-white" />
        </div>

        <h3 className="text-2xl font-bold uppercase italic tracking-wider mb-2">
          {item.title}
        </h3>
        <p className="text-slate-400 text-sm font-mono leading-relaxed opacity-80">
          {item.desc}
        </p>
      </div>

      {/* BOTTOM ACTION AREA */}
      <div className="relative z-10 flex items-center justify-between" style={{ transform: "translateZ(30px)" }}>
        <div className="flex flex-col">
          <span className="text-[10px] font-mono text-indigo-500">ID: 00{index + 1}</span>
          <div className="flex gap-1 mt-1">
             {[1,2,3,4].map(b => <div key={b} className={`h-1 w-4 ${b <= 3 ? 'bg-indigo-500' : 'bg-slate-700'}`} />)}
          </div>
        </div>
        
        <div className="group-hover:translate-x-2 transition-transform">
           <div className="w-10 h-10 border border-indigo-500 flex items-center justify-center rounded-sm">
              <span className="text-indigo-500">»</span>
           </div>
        </div>
      </div>

      {/* BG DECORATIVE SHAPE */}
      <div className="absolute -bottom-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon size={200} />
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
        .group:hover .group-hover\:animate-scan {
          animation: scan 2s linear infinite;
        }
      `}</style>
    </motion.div>
  );
};

export default Pages;