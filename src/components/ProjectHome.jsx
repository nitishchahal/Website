import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Github, ExternalLink, Sparkles, ArrowRight } from "lucide-react";
import { projects } from "../components/ProjectsData";

// Motion Variant Definitions matching your transition design architecture
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function FeaturedProjectsSection() {
  const featuredProjects = projects.slice(0, 6); // Display only the first 6 projects

  return (
    <section className="relative bg-white py-24 overflow-hidden border-t border-slate-100">
      {/* Background Subtle Luxury Glow Filter */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-blue-50/60 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-indigo-50/40 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* UPDATED ANIMATED HEADER GRID ARCHITECTURE */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 gap-6">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-brand rounded-sm rotate-45" />
              <span className="text-brand text-xs font-black uppercase tracking-[0.2em]">
                Case Studies
              </span>
            </div>

            <motion.h2
              variants={fadeUp}
              className="text-brandDark text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tighter"
            >
              Projects That Deliver Real <br className="hidden sm:block" /> Business Impact
            </motion.h2>
            
            
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="shrink-0"
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-lg shadow-slate-900/10 hover:bg-brand hover:shadow-brand/10 transition-all duration-300 group/btn"
            >
              <span>View All Projects</span>
              <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* COMPONENT PRESENTATION GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {featuredProjects.map((project) => (
            <div
              key={project.slug}
              className="group bg-white border border-slate-200/80 rounded-[2.5rem] overflow-hidden hover:-translate-y-3 transition-all duration-700 hover:shadow-[0_35px_80px_-20px_rgba(0,0,0,0.12)]"
            >
              {/* BRAND IMAGE LAYER */}
              <div className="relative h-72 overflow-hidden bg-slate-100">
                {/* ✅ CLS PREVENTION: Explicit dimensions + async loading */}
                <img
                  src={project.heroImage}
                  alt={project.title}
                  width="600"
                  height="480"
                  decoding="async"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* TARGETING CONTEXT CATEGORY CHIP */}
                <div className="absolute top-6 left-6 z-20">
                  <span className="px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/60 text-blue-600 text-[10px] font-black uppercase tracking-widest shadow-sm">
                    {project.category}
                  </span>
                </div>

                {/* ANIMATED HOVER ACTION LAYER OVERLAY */}
                <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-4 z-30">
                  <button className="w-14 h-14 rounded-full bg-white text-slate-900 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 translate-y-5 group-hover:translate-y-0 shadow-lg">
                    <Github size={20} />
                  </button>

                  <Link
                    to={`/projects/${project.slug}`}
                    className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-white hover:text-blue-600 transition-all duration-300 delay-75 translate-y-5 group-hover:translate-y-0 shadow-lg"
                  >
                    <ExternalLink size={20} />
                  </Link>
                </div>
              </div>

              {/* CARD SPECIFICATIONS METRICS BODY */}
              <div className="p-8">
                {/* HEADLINE */}
                <div className="mb-4">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight group-hover:text-brand transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>

                {/* SUMMARY DETAILS DATA */}
                <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-2">
                  {project.tagline}
                </p>

                {/* COMPONENT CAPABILITIES TECH HIGHLIGHTS */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.highlights
                    ?.slice(0, 2)
                    .map((item, i) => (
                      <div
                        key={i}
                        className="text-[10px] font-bold px-3 py-2 rounded-full bg-slate-50 border border-slate-100 text-slate-600"
                      >
                        {item.title}
                      </div>
                    ))}
                </div>

                {/* INTERACTIVE COMPONENT FOOTER NAVIGATION */}
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="flex items-center gap-2 text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] group/link"
                  >
                    <span>View Case Study</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 -rotate-45 group-hover/link:rotate-0 transition-transform duration-300"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>

                  <div className="flex items-center gap-1 select-none">
                    <Sparkles size={14} className="text-blue-600" />
                    
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}