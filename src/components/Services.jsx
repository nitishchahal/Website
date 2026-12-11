// import React from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { servicesData } from "../components/ServicesData";

// import {
//   Smartphone,
//   FileText,
//   ShoppingCart,
//   Code,
//   BookOpen,
//   Share2,
//   Users,
//   ShieldAlert,
//   Settings,
//   Building2,
//   Brain,
//   Cloud,
//   Layers
// } from "lucide-react";


// /* ---------------- ICON MAP (CMS) ---------------- */
// const iconMap = {
//   Smartphone,
//   FileText,
//   ShoppingCart,
//   Code,
//   BookOpen,
//   Share2,
//   Users,
//   ShieldAlert,
//   Settings,
//   Building2,

//   Brain,
//   Cloud,
//   Layers
// };


// /* ---------------- ANIMATIONS ---------------- */
// const container = {
//   hidden: {},
//   show: {
//     transition: {
//       staggerChildren: 0.15,
//     },
//   },
// };

// const fadeUp = {
//   hidden: { opacity: 0, y: 30 },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.6, ease: "easeOut" },
//   },
// };

// const FeaturedServices = () => {
//  const featuredServices = Object.entries(servicesData).map(
//   ([slug, service]) => ({
//     slug,
//     ...service,
//   })
// );


//   return (
//     <section className="relative w-full bg-indigoBg py-12 sm:py-16 font-sans overflow-hidden">
      
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-5 pointer-events-none">
//         <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('../Assets/Images/circuit_pattern.png')] bg-right-top bg-no-repeat bg-contain" />
//         <div className="absolute top-0 left-0 w-1/2 h-full bg-[url('../Assets/Images/circuit_pattern.png')] bg-left-top bg-no-repeat bg-contain scale-x-[-1]" />
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-6">

//         {/* Header */}
//         <motion.div
//           variants={container}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, margin: "-100px" }}
//           className=" mb-12 sm:mb-16"
//         >
//           <div className="flex items-center gap-2 mb-4">
//             <div className="w-2 h-2 bg-brand rounded-sm rotate-45" />
//             <span className="text-brand text-xs font-black uppercase tracking-[0.2em]">
//               Our Services
//             </span>
//           </div>

//           <motion.h2
//             variants={fadeUp}
//             className="text-brandDark text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tighter"
//           >
//             We Offer a Wide Variety <br className="hidden sm:block" /> of IT Services
//           </motion.h2>
//         </motion.div>

//         {/* Cards Grid */}
//         <motion.div
//           variants={container}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, margin: "-100px" }}
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-14 sm:mb-16"
//         >
//           {featuredServices.map((service) => {
//             const Icon = iconMap[service.icon];


//             return (
//               <motion.div
//                 key={service.slug}
//                 variants={fadeUp}
//                 className="group relative rounded-xl4 overflow-hidden
//                            h-[360px] sm:h-[420px] lg:h-[480px]
//                            shadow-soft transition-all duration-500 hover:-translate-y-2"
//               >
//                 <Link to={`/services/${service.slug}`}>

//                   {/* Image */}
//                 <div className="absolute inset-0 overflow-hidden">

//   {/* Image — ✅ CLS PREVENTION: Explicit dimensions + async loading */}
//   <img
//     src={service.cardImage}
//     alt={service.title}
//     width="600"
//     height="480"
//     decoding="async"
//     loading="lazy"
//     className="absolute inset-0 w-full h-full object-cover
//                transition-all duration-700
//                group-hover:scale-110"
//   />

//   {/* Indigo Overlay */}
//   <div className="
//     absolute inset-0 bg-indigo-200/30
//     transition-all duration-700
//     group-hover:bg-indigo-600/0
//   " />

// </div>


//                   {/* Overlay */}
//                   <div className="absolute inset-0 bg-gradient-to-t from-brandDark via-brandDark/40 to-transparent z-10" />

//                   {/* Content */}
//                   <div className="absolute inset-0 z-20 p-6 sm:p-8 lg:p-10 flex flex-col justify-end">

//                     {/* ICON */}
//                     <div className="h-[64px] flex items-end mb-4 isolate">
//                       <div
//                         className="
//                           bg-brand-gradient
//                           w-12 h-12 sm:w-14 sm:h-14
//                           rounded-2xl flex items-center justify-center
//                            transition-transform duration-300 transform-gpu
//                         "
//                       >
//                         <Icon
//                           className="
//                             w-7 h-7 text-white
//                             transition-transform duration-300
//                             group-hover:scale-110 will-change-transform
//                           "
//                         />
//                       </div>
//                     </div>

//                     {/* TITLE */}
//                     <h3 className="text-white text-xl sm:text-2xl font-black uppercase tracking-tighter
//                                    h-[56px] sm:h-[64px] line-clamp-2 mb-3">
//                       {service.title}
//                     </h3>

//                     {/* DESCRIPTION */}
//                     <p className="text-textSoft text-sm leading-relaxed mb-4
//                                    h-[60px]
//                                    opacity-0 group-hover:opacity-100
//                                    transition-opacity duration-500 line-clamp-3">
//                       {service.desc}
//                     </p>

//                     {/* LINE */}
//                     <div className="h-[2px]">
//                       <div className="w-0 h-full bg-bluePrimary group-hover:w-full transition-all duration-500" />
//                     </div>

//                   </div>
//                 </Link>
//               </motion.div>
//             );
//           })}
//         </motion.div>

       

//       </div>
//     </section>
//   );
// };

// export default FeaturedServices;


import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { servicesData } from "../components/ServicesData";

import {
  Smartphone,
  FileText,
  ShoppingCart,
  Code,
  BookOpen,
  Share2,
  Users,
  ShieldAlert,
  Settings,
  Building2,
  Brain,
  Cloud,
  Layers,
  ArrowUpRight
} from "lucide-react";

/* ---------------- ICON MAP (CMS) ---------------- */
const iconMap = {
  Smartphone,
  FileText,
  ShoppingCart,
  Code,
  BookOpen,
  Share2,
  Users,
  ShieldAlert,
  Settings,
  Building2,
  Brain,
  Cloud,
  Layers
};

/* ---------------- ANIMATIONS ---------------- */
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const FeaturedServices = () => {
  const featuredServices = Object.entries(servicesData).map(
    ([slug, service]) => ({
      slug,
      ...service,
    })
  );

  return (
    <section className="relative w-full bg-indigoBg py-12 sm:py-16 font-sans overflow-hidden antialiased">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('../Assets/Images/circuit_pattern.png')] bg-right-top bg-no-repeat bg-contain" />
        <div className="absolute top-0 left-0 w-1/2 h-full bg-[url('../Assets/Images/circuit_pattern.png')] bg-left-top bg-no-repeat bg-contain scale-x-[-1]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 sm:mb-16"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-brand rounded-sm rotate-45" />
            <span className="text-brand text-xs font-black uppercase tracking-[0.2em]">
              Our Services
            </span>
          </div>

          <motion.h2
            variants={fadeUp}
            className="text-brandDark text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tighter"
          >
            We Offer a Wide Variety <br className="hidden sm:block" /> of IT Services
          </motion.h2>
        </motion.div>

        {/* Cards Grid using Requested Layout Design */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mb-14 sm:mb-16"
        >
          {featuredServices.map((service, index) => {
            const Icon = iconMap[service.icon] || Settings;
            
            // Apply high-priority fetch rules strictly to the first viewport row
            const isFirstRow = index < 3;

            return (
              <motion.div
                key={service.slug}
                variants={fadeUp}
                className="group relative rounded-2xl overflow-hidden h-[400px] sm:h-[440px] lg:h-[460px] border border-slate-200/50 bg-slate-900 shadow-lg shadow-slate-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-200/80 transform-gpu will-change-transform flex flex-col justify-end"
              >
                <Link to={`/services/${service.slug}`} className="absolute inset-0 z-30" />
                
                {/* Dynamic Source Image Background */}
                <img
                  src={service.cardImage}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out transform-gpu group-hover:scale-105"
                  loading={isFirstRow ? "eager" : "lazy"}
                  fetchpriority={isFirstRow ? "high" : "low"}
                  decoding={isFirstRow ? "sync" : "async"}
                />

                {/* High-End Deep Contrast Linear Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-95" />
                
                {/* Visual Interface Content Container */}
                <div className="absolute inset-0 z-20 p-6 sm:p-8 flex flex-col justify-end h-full pointer-events-none">
                  
                  {/* Floating Premium Top Accent Element */}
                  <div className="absolute top-6 right-6 opacity-0 transform translate-y-[-10px] group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <div className="p-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>

                  {/* Integrated Active Status Icon block */}
                  <div className="mb-4">
                    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-12 h-12 rounded-xl flex items-center justify-center shadow-md shadow-indigo-500/20 transition-transform duration-300 transform-gpu group-hover:scale-110">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Service Descriptive Module Stack */}
                  <div className="space-y-2.5">
                    <h3 className="text-white text-xl font-bold tracking-tight line-clamp-2 transition-colors duration-200 group-hover:text-blue-400">
                      {service.title}
                    </h3>

                    <p className="text-slate-300 text-sm leading-relaxed line-clamp-3 transition-opacity duration-300">
                      {service.desc}
                    </p>
                  </div>

                  {/* Base Interaction Progress Rule */}
                  <div className="mt-5 h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
                    <div className="w-0 h-full bg-gradient-to-r from-blue-500 to-indigo-500 group-hover:w-full transition-all duration-500 ease-out" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default FeaturedServices;
