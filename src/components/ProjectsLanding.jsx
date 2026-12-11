// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import PageHero from "../components/PageHero";
// import heroBg from "../Assets/Images/hero1.png";
// import { Github, ExternalLink, Sparkles } from "lucide-react";
// import { projects } from "../components/ProjectsData";

// const ProjectsLanding = () => {
//   const [currentPage, setCurrentPage] = useState(1);

//   const perPage = 6;
//   const totalPages = Math.ceil(projects.length / perPage);

//   const currentProjects = projects.slice(
//     (currentPage - 1) * perPage,
//     currentPage * perPage
//   );

//   return (
//     <div className="bg-white min-h-screen overflow-hidden">
//       {/* HERO */}
//       <PageHero
//         title="Our Projects"
//         subtitle="Explore how we solve real business challenges through scalable technology, AI solutions, and enterprise-grade systems."
//         bgImage={heroBg}
//       />

//       <section className="max-w-7xl mx-auto px-6 py-24 relative">
//         {/* Background Glow */}
//         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50 blur-[120px] rounded-full pointer-events-none -z-10" />

//         {/* Heading */}
//         <div className="mb-20 max-w-3xl">
//           <span className="text-blue-600 uppercase tracking-[0.35em] text-xs font-black">
//             Case Studies
//           </span>

//           <h2 className="text-5xl md:text-6xl font-black text-slate-900 mt-4 leading-none tracking-tight">
//             Projects That Deliver Real Business Impact
//           </h2>

//           <p className="text-lg text-slate-500 mt-6 leading-relaxed">
//             We build enterprise platforms,
//             intelligent automation systems,
//             AI-powered applications, and
//             scalable digital products tailored
//             to real-world business needs.
//           </p>
//         </div>

//         {/* PROJECT GRID */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
//           {currentProjects.map((project) => (
//             <div
//               key={project.slug}
//               className="group bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden hover:-translate-y-3 transition-all duration-700 hover:shadow-[0_35px_80px_-20px_rgba(0,0,0,0.12)]"
//             >
//               {/* IMAGE */}
//               <div className="relative h-72 overflow-hidden">
//                 <img
//                   src={project.heroImage}
//                   alt={project.title}
//                   className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
//                 />

//                 {/* CATEGORY */}
//                 <div className="absolute top-6 left-6 z-20">
//                   <span className="px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-blue-600 text-[10px] font-black uppercase tracking-widest shadow-sm">
//                     {project.category}
//                   </span>
//                 </div>

//                 {/* Hover Overlay */}
//                 <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-4">
//                   <button className="w-14 h-14 rounded-full bg-white text-slate-900 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 translate-y-5 group-hover:translate-y-0">
//                     <Github size={20} />
//                   </button>

//                   <Link
//                     to={`/projects/${project.slug}`}
//                     className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-white hover:text-blue-600 transition-all duration-300 delay-75 translate-y-5 group-hover:translate-y-0"
//                   >
//                     <ExternalLink size={20} />
//                   </Link>
//                 </div>
//               </div>

//               {/* CONTENT */}
//               <div className="p-8">
//                 {/* TITLE */}
//                 <div className="mb-4">
//                   <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight group-hover:text-blue-600 transition-colors">
//                     {project.title}
//                   </h3>
//                 </div>

//                 {/* TAGLINE */}
//                 <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-2">
//                   {project.tagline}
//                 </p>

//                 {/* HIGHLIGHTS */}
//                 <div className="flex flex-wrap gap-2 mb-8">
//                   {project.highlights
//                     ?.slice(0, 2)
//                     .map((item, i) => (
//                       <div
//                         key={i}
//                         className="text-[10px] font-bold px-3 py-2 rounded-full bg-slate-100 text-slate-600"
//                       >
//                         {item.title}
//                       </div>
//                     ))}
//                 </div>

//                 {/* FOOTER */}
//                 <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
//                   <Link
//                     to={`/projects/${project.slug}`}
//                     className="flex items-center gap-2 text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] group/link"
//                   >
//                     <span>View Case Study</span>

//                     <svg
//                       viewBox="0 0 24 24"
//                       fill="currentColor"
//                       className="w-4 h-4 -rotate-45 group-hover/link:rotate-0 transition-transform duration-300"
//                     >
//                       <path
//                         fillRule="evenodd"
//                         d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
//                         clipRule="evenodd"
//                       />
//                     </svg>
//                   </Link>

//                   <div className="flex items-center gap-1">
//                     <Sparkles size={14} className="text-blue-600" />

//                     <span className="text-xs font-semibold text-slate-500">
//                       Premium
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* PAGINATION */}
//         {totalPages > 1 && (
//           <div className="flex justify-center items-center gap-3 mt-24">
//             {[...Array(totalPages)].map((_, i) => (
//               <button
//                 key={i}
//                 onClick={() => setCurrentPage(i + 1)}
//                 className={`w-12 h-12 rounded-2xl text-xs font-black transition-all duration-300 ${
//                   currentPage === i + 1
//                     ? "bg-slate-900 text-white shadow-xl scale-110"
//                     : "bg-white text-slate-400 border border-slate-200 hover:border-blue-200 hover:text-blue-600"
//                 }`}
//               >
//                 {String(i + 1).padStart(2, "0")}
//               </button>
//             ))}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// };

// export default ProjectsLanding;


import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "../components/PageHero";
import heroBg from "../Assets/Images/hero1.png";
import { Github, ExternalLink, Layers, SlidersHorizontal, ArrowUpRight } from "lucide-react";
import { projects } from "../components/ProjectsData";
import SEO from "./SEO";
import { SITE_URL } from "../config/site";
import { breadcrumbList, webPageSchema } from "../utils/jsonLd";

// Fluid Animation Layouts
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 80, damping: 18 } 
  },
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2 } }
};

const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const ProjectsLanding = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 6;

  // Dynamically group client project categories
  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category));
    return ["All", ...Array.from(unique)];
  }, []);

  // Filter projects actively
  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const totalPages = Math.ceil(filteredProjects.length / perPage);

  const currentProjects = useMemo(() => {
    return filteredProjects.slice(
      (currentPage - 1) * perPage,
      currentPage * perPage
    );
  }, [filteredProjects, currentPage, perPage]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1); 
  };

  return (
    <>
    <SEO
      title="Software & AI Project Case Studies"
      description="Explore Swap Infotech project case studies across healthcare AI, enterprise automation, digital twins, and fintech platforms."
      canonical={`${SITE_URL}/projects`}
      jsonLd={[
        webPageSchema({
          name: "Software & AI Project Case Studies",
          description:
            "Explore Swap Infotech project case studies across healthcare AI, enterprise automation, digital twins, and fintech platforms.",
          url: "/projects",
        }),
        breadcrumbList([
          { name: "Home", url: "/" },
          { name: "Projects", url: "/projects" },
        ]),
      ]}
    />
    <div className="bg-slate-50/50 min-h-screen font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Dynamic Hero Section */}
      <PageHero
        title="Our Projects"
        subtitle="Explore how we solve real business challenges through scalable tech, advanced automation, and enterprise systems."
        bgImage={heroBg}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative">
        {/* Subtle Ambient Mesh Overlays */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/20 to-indigo-200/20 blur-[120px] rounded-full pointer-events-none -z-10" />
        <div className="absolute bottom-1/3 left-0 w-[400px] h-[400px] bg-sky-200/20 blur-[100px] rounded-full pointer-events-none -z-10" />

        {/* Section Header */}
        <motion.div 
          variants={headerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 max-w-3xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="h-1.5 w-6 bg-blue-600 rounded-full" />
            <span className="text-blue-600 uppercase tracking-[0.2em] text-xs font-bold">
              Case Studies
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Engineered Systems That Drive Real Business Value
          </h2>

          <p className="text-base sm:text-lg text-slate-500 mt-4 leading-relaxed max-w-2xl">
            A curated cross-section of internal platforms, automated pipelines, and premium client architectures built for reliable cross-platform scaling.
          </p>
        </motion.div>

        {/* Responsive Category Selector Module */}
        <div className="mb-12 pb-6 border-b border-slate-200/60 w-full">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal size={14} className="text-slate-400" />
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
              Filter Architectural Track
            </span>
          </div>

          {/* Filter Row Component */}
          <div className="flex items-center gap-2 w-full overflow-x-auto pb-2 scrollbar-none sm:flex-wrap">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`
                    px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide
                    transition-all duration-200 shrink-0 whitespace-nowrap outline-none focus:ring-2 focus:ring-blue-500/20
                    ${
                      isActive
                        ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-slate-900"
                    }
                  `}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scalable Presentation Portfolio Grid */}
        <motion.div 
          layout
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 min-h-[300px]"
        >
          <AnimatePresence mode="popLayout">
            {currentProjects.map((project) => (
              <motion.div
                layout
                key={project.slug}
                variants={cardVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                className="group bg-white border border-slate-200/70 rounded-2xl overflow-hidden hover:border-slate-300 transition-all duration-300 flex flex-col h-full hover:shadow-xl hover:shadow-slate-100"
              >
                {/* Image Section & Structural Badges */}
                <div className="relative h-56 sm:h-60 overflow-hidden bg-slate-100 shrink-0">
                  {/* ✅ CLS PREVENTION: Explicit dimensions + async decoding for project thumbnails */}
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    width="600"
                    height="480"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-sm border border-slate-200/40 text-blue-600 text-[11px] font-bold tracking-wide shadow-sm">
                      {project.category}
                    </span>
                  </div>

                  {/* Accessible Hover Overlay Block */}
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl}
                        target="_blank" 
                        rel="noreferrer"
                        className="p-3 rounded-xl bg-white text-slate-800 hover:bg-blue-600 hover:text-white transition-colors duration-200 shadow-md transform translate-y-2 group-hover:translate-y-0"
                      >
                        <Github size={18} />
                      </a>
                    )}
                    <Link
                      to={`/projects/${project.slug}`}
                      className="p-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200 shadow-md transform translate-y-2 group-hover:translate-y-0"
                    >
                      <ExternalLink size={18} />
                    </Link>
                  </div>
                </div>

                {/* Specs Body Module */}
                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                  <div className="mb-6">
                    <Link to={`/projects/${project.slug}`}>
                      <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2 group-hover:text-blue-600 transition-colors duration-200 flex items-center gap-1">
                        {project.title}
                        <ArrowUpRight size={16} className="text-slate-400 opacity-0 group-hover:opacity-100 group-hover:text-blue-600 transition-all duration-200 transform group-hover:translate-x-0.5" />
                      </h3>
                    </Link>
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                      {project.tagline}
                    </p>
                  </div>

                  <div>
                    {/* Embedded Technology Chips System */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.highlights?.slice(0, 3).map((item, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 transition-colors duration-200"
                        >
                          {item.title}
                        </span>
                      ))}
                    </div>

                    {/* Footer Container */}
                    <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 hover:text-blue-600 transition-colors duration-200 group/link"
                      >
                        <span>Read Case Study</span>
                        <span className="transform group-hover/link:translate-x-1 transition-transform duration-200">→</span>
                      </Link>

                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider">
                        Enterprise
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty Catalog Fallback UI */}
        {filteredProjects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 border border-dashed border-slate-200 rounded-2xl bg-white px-4"
          >
            <Layers className="mx-auto mb-3 text-slate-300" size={32} />
            <p className="text-slate-500 text-sm font-medium">No architecture blueprints fit this specific filter configuration.</p>
          </motion.div>
        )}

        {/* Pagination Control Node */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-16">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-10 h-10 rounded-xl text-xs font-bold transition-all duration-200 ${
                  currentPage === i + 1
                    ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                    : "bg-white text-slate-500 border border-slate-200 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
    </>
  );
};

export default ProjectsLanding;