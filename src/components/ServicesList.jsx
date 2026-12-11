import { NavLink } from "react-router-dom";
import { servicesData } from "./ServicesData";
import { Check, ChevronRight } from "lucide-react";

const ServicesList = () => {
  return (
    /* 1. Adjusted border-radius for mobile (rounded-[1.5rem] md:rounded-[2.5rem]) 
       2. Adjusted padding for mobile (p-5 md:p-7)
    */
    <div className="relative overflow-hidden bg-[#0f0f0f] rounded-[1.5rem] md:rounded-[2.5rem] p-5 md:p-7 shadow-[0_30px_60px_-12px_rgba(0,0,0,0.7)] border border-white/[0.05]">
      
      {/* Dynamic Background Glow */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-600/5 blur-[100px] pointer-events-none" />
      
      {/* Header Section */}
      <div className="flex flex-col mb-2 px-1">
        <div className="flex items-center gap-4 mb-4">
          <div className="relative flex items-center justify-center">
            <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-blue-500/40" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
          </div>
          
          <h2 className="text-[10px] font-black uppercase tracking-[0.35em] text-white/50">
            Our Expertise
          </h2>
        </div>

        {/* High-tech divider */}
        <div className="relative h-[1px] w-full bg-gradient-to-r from-white/10 via-white/[0.05] to-transparent">
          <div className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent animate-[shimmer_4s_infinite]" />
        </div>
      </div>

      {/* Navigation List - Slightly tighter gap on mobile */}
      <nav className="space-y-1 md:space-y-2 mt-4">
        {Object.entries(servicesData).map(([slug, service]) => (
          <NavLink
            key={slug}
            to={`/services/${slug}`}
            className={({ isActive }) =>
              `group relative flex items-center justify-between py-3 md:py-4 px-4 md:px-5 rounded-xl md:rounded-2xl 
                transition-all duration-500 ease-out border transform-gpu ${
                isActive
                  ? "text-white bg-white/[0.06] border-white/10 shadow-lg"
                  : "text-gray-500 border-transparent hover:bg-white/[0.03] hover:text-gray-200"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div
                  className={`
                    absolute inset-0 rounded-xl md:rounded-2xl opacity-0 transition-opacity duration-500
                    bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10
                    ${isActive ? "opacity-100" : "group-hover:opacity-100"}
                  `}
                />

               <div className="relative z-10 flex items-center justify-between w-full gap-3">
  
  {/* TEXT AREA */}
  <div className="flex-1 min-w-0">
    <span
      className={`
        block font-semibold text-xs md:text-sm tracking-wide
        transition-all duration-500 break-words
        ${isActive ? "translate-x-1" : "group-hover:translate-x-1"}
      `}
    >
      {service.title}
    </span>
  </div>

  {/* ICON AREA (Fixed Width) */}
  <div
    className="
      flex-shrink-0
      w-7 h-7 md:w-8 md:h-8
      flex items-center justify-center
      rounded-lg md:rounded-xl
      bg-white/[0.03]
      border border-white/5
      group-hover:border-blue-500/30
      transition-all duration-500
    "
  >
    <Check
      size={12}
      className={`
        absolute text-blue-400 transition-all duration-500 stroke-[3px]
        ${isActive
          ? "scale-100 opacity-100 rotate-0"
          : "scale-50 opacity-0 -rotate-12 group-hover:scale-100 group-hover:opacity-100 group-hover:rotate-0"
        }
      `}
    />

    <ChevronRight
      size={12}
      className={`
        transition-all duration-500
        ${isActive
          ? "scale-0 opacity-0"
          : "opacity-50 group-hover:opacity-0 group-hover:scale-150"
        }
      `}
    />
  </div>
</div>


                <span className={`
                  absolute left-2 w-[2px] md:w-[3px] rounded-full bg-blue-500
                  transition-all duration-500 ease-in-out
                  ${isActive ? "h-6 opacity-100" : "h-0 opacity-0 group-hover:h-3 group-hover:opacity-50"}
                `} />
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default ServicesList;