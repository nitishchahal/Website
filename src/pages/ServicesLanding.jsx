// // pages/ServicesLanding.jsx
// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { servicesData } from "../components/ServicesData";
// import PageHero from "../components/PageHero";
// import heroBg from "../Assets/Images/ServicesHero.webp";
// import SEO from "../components/SEO";
// import ContactSection from "../components/ContactSection";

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
//   Layers,
//   ArrowUpRight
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

// const ServicesLanding = () => {
//   const servicesArray = Object.entries(servicesData).map(([slug, service]) => ({
//     slug,
//     ...service,
//   }));

//   const perPage = 12;
//   const [currentPage, setCurrentPage] = useState(1);
//   const totalPages = Math.ceil(servicesArray.length / perPage);

//   const currentServices = servicesArray.slice(
//     (currentPage - 1) * perPage,
//     currentPage * perPage,
//   );

//   return (
//     <>
//       <SEO
//         title="Enterprise Software Development Services | AI, Cloud & SaaS Solutions"
//         description="Explore Swap Infotech's enterprise software development services including AI solutions, SaaS platforms, cloud engineering, DevOps automation, and custom application development."
//       />
//       <PageHero
//         bgImage={heroBg}
//         breadcrumb="HOME / SERVICES"
//         title="Our Services"
//       />

//       <section className="relative w-full bg-slate-50 py-16 sm:py-20 lg:py-24 overflow-hidden antialiased">
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
//           {/* Main Services Interactive Grid */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
//             {currentServices.map((service) => {
//               const Icon = iconMap[service.icon] || Settings;

//               return (
//                 <Link
//                   key={service.slug}
//                   to={`/services/${service.slug}`}
//                   className="group relative rounded-2xl overflow-hidden h-[400px] sm:h-[440px] lg:h-[460px] border border-slate-200/50 bg-slate-900 shadow-lg shadow-slate-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-200/80 transform-gpu will-change-transform flex flex-col justify-end"
//                 >
//                   {/* Dynamic Source Image Background */}
//                   <img
//                     src={service.cardImage}
//                     alt={service.title}
//                     className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out transform-gpu group-hover:scale-105"
//                     loading="lazy"
//                   />

//                   {/* High-End Deep Contrast Linear Overlay Gradient */}
//                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-95" />
                  
//                   {/* Visual Interface Content Container */}
//                   <div className="absolute inset-0 z-20 p-6 sm:p-8 flex flex-col justify-end h-full">
                    
//                     {/* Floating Premium Top Accent Element */}
//                     <div className="absolute top-6 right-6 opacity-0 transform translate-y-[-10px] group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
//                       <div className="p-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white">
//                         <ArrowUpRight size={18} />
//                       </div>
//                     </div>

//                     {/* Integrated Active Status Icon block */}
//                     <div className="mb-4">
//                       <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-12 h-12 rounded-xl flex items-center justify-center shadow-md shadow-indigo-500/20 transition-transform duration-300 transform-gpu group-hover:scale-110">
//                         <Icon className="w-5 h-5 text-white" />
//                       </div>
//                     </div>

//                     {/* Service Descriptive Module Stack */}
//                     <div className="space-y-2.5">
//                       <h3 className="text-white text-xl font-bold tracking-tight line-clamp-2 transition-colors duration-200 group-hover:text-blue-400">
//                         {service.title}
//                       </h3>

//                       <p className="text-slate-300 text-sm leading-relaxed line-clamp-3 transition-opacity duration-300">
//                         {service.desc}
//                       </p>
//                     </div>

//                     {/* Base Interaction Progress Rule */}
//                     <div className="mt-5 h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
//                       <div className="w-0 h-full bg-gradient-to-r from-blue-500 to-indigo-500 group-hover:w-full transition-all duration-500 ease-out" />
//                     </div>
//                   </div>
//                 </Link>
//               );
//             })}
//           </div>

//           {/* Fully Functional Premium Navigation & Pagination Control Block */}
//           {totalPages > 1 && (
//             <div className="flex flex-wrap justify-center items-center gap-3 mt-16 sm:mt-20 pt-8 border-t border-slate-200/60">
//               {[...Array(totalPages)].map((_, i) => (
//                 <button
//                   key={i}
//                   onClick={() => setCurrentPage(i + 1)}
//                   className={`
//                     w-11 h-11 rounded-xl text-xs font-bold tracking-wide
//                     transition-all duration-200
//                     ${
//                       currentPage === i + 1
//                         ? "bg-slate-900 text-white shadow-md shadow-slate-900/10 scale-105"
//                         : "bg-white text-slate-500 border border-slate-200 hover:text-slate-900 hover:border-slate-300"
//                     }
//                   `}
//                 >
//                   {String(i + 1).padStart(2, "0")}
//                 </button>
//               ))}

//               {currentPage < totalPages && (
//                 <button
//                   onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
//                   className="sm:ml-4 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-wide transition-colors duration-200 shadow-md shadow-blue-600/10 flex items-center gap-2 group"
//                 >
//                   <span>Next Page</span>
//                   <span className="transform group-hover:translate-x-0.5 transition-transform duration-200">→</span>
//                 </button>
//               )}
//             </div>
//           )}
//         </div>
//       </section>
      
//       <ContactSection />
//     </>
//   );
// };

// export default ServicesLanding;



// pages/ServicesLanding.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { servicesData } from "../components/ServicesData";
import PageHero from "../components/PageHero";
import heroBg from "../Assets/Images/ServicesHero.webp";
import SEO from "../components/SEO";
import { breadcrumbList, webPageSchema } from "../utils/jsonLd";
import ContactSection from "../components/ContactSection";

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

const ServicesLanding = () => {
  const servicesArray = Object.entries(servicesData).map(([slug, service]) => ({
    slug,
    ...service,
  }));

  const perPage = 12;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(servicesArray.length / perPage);

  const currentServices = servicesArray.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage,
  );

  return (
    <>
      <SEO
        title="Enterprise Software Development Services | AI, Cloud & SaaS Solutions"
        description="Explore Swap Infotech's enterprise software development services including AI solutions, SaaS platforms, cloud engineering, DevOps automation, and custom application development."
        jsonLd={[
          webPageSchema({
            name: "Enterprise Software Development Services",
            description:
              "Explore Swap Infotech's enterprise software development services including AI, SaaS, cloud engineering, and DevOps automation.",
            url: "/services",
          }),
          breadcrumbList([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
          ]),
        ]}
      />
      <PageHero
        bgImage={heroBg}
        breadcrumb="HOME / SERVICES"
        title="Our Services"
      />

      <section className="relative w-full bg-slate-50 py-16 sm:py-20 lg:py-24 overflow-hidden antialiased">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Services Interactive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {currentServices.map((service, index) => {
              const Icon = iconMap[service.icon] || Settings;
              
              // Only apply high-priority fetch rules to images running in the initial viewpoint matrix row
              const isFirstRow = index < 3;

              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group relative rounded-2xl overflow-hidden h-[400px] sm:h-[440px] lg:h-[460px] border border-slate-200/50 bg-slate-900 shadow-lg shadow-slate-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-200/80 transform-gpu will-change-transform flex flex-col justify-end"
                >
                  {/* Dynamic Source Image Background — Web-Vitals Optimization Applied */}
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
                  <div className="absolute inset-0 z-20 p-6 sm:p-8 flex flex-col justify-end h-full">
                    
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
                </Link>
              );
            })}
          </div>

          {/* Fully Functional Premium Navigation & Pagination Control Block */}
          {totalPages > 1 && (
            <div className="flex flex-wrap justify-center items-center gap-3 mt-16 sm:mt-20 pt-8 border-t border-slate-200/60">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setCurrentPage(i + 1);
                    window.scrollTo({ top: 300, behavior: "smooth" });
                  }}
                  className={`
                    w-11 h-11 rounded-xl text-xs font-bold tracking-wide
                    transition-all duration-200
                    ${
                      currentPage === i + 1
                        ? "bg-slate-900 text-white shadow-md shadow-slate-900/10 scale-105"
                        : "bg-white text-slate-500 border border-slate-200 hover:text-slate-900 hover:border-slate-300"
                    }
                  `}
                >
                  {String(i + 1).padStart(2, "0")}
                </button>
              ))}

              {currentPage < totalPages && (
                <button
                  onClick={() => {
                    setCurrentPage((p) => Math.min(p + 1, totalPages));
                    window.scrollTo({ top: 300, behavior: "smooth" });
                  }}
                  className="sm:ml-4 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-wide transition-colors duration-200 shadow-md shadow-blue-600/10 flex items-center gap-2 group"
                >
                  <span>Next Page</span>
                  <span className="transform group-hover:translate-x-0.5 transition-transform duration-200">→</span>
                </button>
              )}
            </div>
          )}
        </div>
      </section>
      
      <ContactSection />
    </>
  );
};

export default ServicesLanding;