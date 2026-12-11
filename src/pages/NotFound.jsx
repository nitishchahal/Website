import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import bgImage from "../Assets/Images/hero6.png";
import SEO from "../components/SEO";

export default function NotFound() {
  return (
    <>
    <SEO
      title="Page Not Found"
      description="The page you requested could not be found on Swap Infotech."
      robots="noindex, nofollow"
    />
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-950 select-none flex items-center justify-center">
      
      {/* 🖼️ Premium Immersive Background Layer with Smooth Floating Scale */}
      <motion.div
        animate={{
          scale: [1.04, 1.01, 1.04],
          type: "tween"
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut"
        }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* Luxury Vignette and Multi-layered Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/70 to-slate-950 layer-overlay backdrop-blur-[3px] z-0" />
      <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 20%, rgba(2, 6, 23, 0.6) 100%) pointer-events-none" />

      {/* 🏢 Main Interface Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 py-24 flex flex-col items-center justify-center text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-white flex flex-col items-center"
        >
          {/* Subtle Premium Capsule Kicker */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.03] mb-6">
            <span className="text-white/40 font-semibold tracking-widest text-[10px] uppercase">
              Error Code
            </span>
          </div>

          {/* Bold Minimalist Typography Headline */}
          <h1 className="text-8xl sm:text-9xl md:text-[11rem] font-black tracking-tighter leading-none mb-2 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/20 select-none">
            404
          </h1>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-4 text-white/90">
            Page Not Found
          </h2>

          {/* Editorial Error Description */}
          <p className="text-slate-400 text-base sm:text-lg font-normal max-w-md mb-10 leading-relaxed tracking-wide">
            The system could not locate the requested interface route. Return to the master directory to continue.
          </p>

          {/* Premium Enterprise CTA Button */}
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="px-8 py-4 text-sm font-semibold rounded-full bg-white text-slate-950 hover:bg-slate-100 transition-colors shadow-2xl shadow-white/5 cursor-pointer border border-white"
            >
              Go To Home Page
            </motion.div>
          </Link>
          
        </motion.div>
      </div>
    </div>
    </>
  );
}