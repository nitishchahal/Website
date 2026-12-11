// import React from "react";
// import { motion } from "framer-motion";
// import globe from "../Assets/Images/h1-bg1.png";
// import { ArrowUpRight } from "lucide-react";
// import heroCombined from "../Assets/Images/Group5911.png";
// import { useNavigate } from "react-router-dom";


// const container = {
//   hidden: {},
//   show: {
//     transition: {
//       staggerChildren: 0.12,
//     },
//   },
// };

// const fadeUp = {
//   hidden: { opacity: 0, y: 24 },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.6, ease: "easeOut" },
//   },
// };

// const fadeLeft = {
//   hidden: { opacity: 0, x: -20 },
//   show: {
//     opacity: 1,
//     x: 0,
//     transition: { duration: 0.5, ease: "easeOut" },
//   },
// };

// const AboutSection = () => {
//   const navigate = useNavigate();

//   return (
//     <section className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 py-14 sm:py-16 lg:py-20 font-sans">
//       <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

//         {/* LEFT CONTENT */}
//         <motion.div
//           variants={container}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, margin: "-100px" }}
//           className="w-full lg:w-1/2 space-y-5 sm:space-y-6"
//         >
//           <motion.div
//             variants={fadeUp}
//             className="flex items-center gap-2 mb-4"
//           >
//             <div className="w-2 h-2 bg-brand rounded-sm rotate-45" />
//             <span className="text-brand text-xs font-black uppercase tracking-[0.2em]">
//               Who We Bring
//             </span>
//           </motion.div>

//           <motion.h2
//             variants={fadeUp}
//             className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-textPrimary leading-tight"
//           >
//             Exclusive Technology to Provide IT Solutions & Services
//           </motion.h2>

//           <motion.p
//             variants={fadeUp}
//             className="text-textSecondary text-base sm:text-lg leading-relaxed"
//           >
//             We have over 9+ years of experience in all stages of software design,
//             development, maintenance, and support.
//           </motion.p>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
//             {[
//               "IT Professional services",
//               "Application Development services",
//               "Managed IT services",
//               "Maintenance And Support",
//             ].map((item, i) => (
//               <motion.div
//                 key={i}
//                 variants={fadeLeft}
//                 className="flex items-center gap-2 text-textPrimary font-medium"
//               >
//                 <span className="text-bluePrimary font-bold">✓</span>
//                 {item}
//               </motion.div>
//             ))}
//           </div>

//           <motion.p
//             variants={fadeUp}
//             className="text-textSecondary italic text-sm sm:text-base"
//           >
//             Our teams know how to harness the power of data, artificial intelligence,
//             modernising core, optimising and automating operations to achieve your business goals.
//           </motion.p>

//           <motion.div variants={fadeUp} className="pt-3 sm:pt-4">
//             <motion.button
//              onClick={() => navigate("/about")}
//               initial={{ y: 20, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ delay: 0.65, duration: 0.5 }}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.97 }}
//               className="
//                 group
//                 bg-brand-gradient text-white
//                 px-7 sm:px-8 py-3.5 sm:py-4
//                 rounded-md font-black
//                 text-[11px] sm:text-[12px]
//                 uppercase tracking-widest
//                 transition-all duration-300
                
//                 flex items-center gap-2
//               "
//             >
//               <span>More About Us</span>

//               <svg
//                 viewBox="0 0 24 24"
//                 fill="currentColor"
//                 className="w-3 h-3 -rotate-45 group-hover:rotate-0 transition-transform duration-300"
//               >
//                 <path
//                   fillRule="evenodd"
//                   d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
//                   clipRule="evenodd"
//                 />
//               </svg>
//             </motion.button>
//           </motion.div>
//         </motion.div>

//         {/* RIGHT IMAGES */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7, ease: "easeOut" }}
//           className="w-full lg:w-1/2 relative flex justify-center items-center mt-10 lg:mt-0"
//         >
//           <motion.img
//             src={globe}
//             alt="Globe Background"
//             animate={{ y: [0, -10, 0] }}
//             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-80 w-[90%] sm:w-full max-w-sm sm:max-w-md -z-10"
//           />

//           <div className="relative">
//             <motion.img
//               src={heroCombined}
//               alt="Team and Technology"
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.2, duration: 0.6 }}
//               className="w-full h-auto object-contain max-w-sm sm:max-w-md md:max-w-lg"
//             />

//             <motion.div
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 0.4 }}
//               transition={{ delay: 0.4 }}
//               className="absolute -bottom-5 -right-5 sm:-bottom-6 sm:-right-6 grid grid-cols-4 gap-2"
//             >
//               {[...Array(16)].map((_, i) => (
//                 <div
//                   key={i}
//                   className="w-1.5 h-1.5 bg-bluePrimary rounded-full"
//                 />
//               ))}
//             </motion.div>
//           </div>
//         </motion.div>

//       </div>
//     </section>
//   );
// };

// export default AboutSection;


import React from "react";
import { motion } from "framer-motion";
import heroCombined from "../Assets/Images/Group5911.webp";
import { useNavigate } from "react-router-dom";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -20 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const AboutSection = () => {
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 py-14 sm:py-16 lg:py-20 font-sans">
      <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-16">

        {/* LEFT CONTENT */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="w-full lg:w-1/2 space-y-5 sm:space-y-6"
        >
          {/* Tagline label */}
          <motion.div variants={fadeUp} className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-brand rounded-sm rotate-45" />
            <span className="text-brand text-xs font-black uppercase tracking-[0.2em]">
              About Our Company
            </span>
          </motion.div>

          {/* Simple, strong headline with target search keywords */}
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-textPrimary leading-tight tracking-tight"
          >
            Enterprise IT Solutions & Custom Software Engineering
          </motion.h2>

          {/* Direct, clear proof of experience statement */}
          <motion.p
            variants={fadeUp}
            className="text-textSecondary text-base sm:text-lg leading-relaxed"
          >
            We deliver reliable software design, application development, cloud 
            infrastructure management, and 24/7 technical support backed by 9+ years 
            of industry experience.
          </motion.p>

          {/* Clean, consistently formatted capabilities grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            {[
              "IT Consulting & Strategy",
              "Custom Application Development",
              "Managed Cloud Services",
              "Software Maintenance & Support",
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeLeft}
                className="flex items-center gap-2 text-textPrimary font-semibold text-sm sm:text-base"
              >
                <span className="text-bluePrimary font-black">✓</span>
                {item}
              </motion.div>
            ))}
          </div>

          {/* Core high-impact tech pitch without redundant phrasing */}
          <motion.p
            variants={fadeUp}
            className="text-textSecondary text-sm sm:text-base border-l-2 border-brand pl-4 leading-relaxed"
          >
            Our global team leverages advanced data architectures, cloud systems, and 
            automation to accelerate your digital growth and maximize operational performance.
          </motion.p>

          <motion.div variants={fadeUp} className="pt-2">
            <button
              onClick={() => navigate("/about-us")}
              className="
                group
                bg-brand-gradient text-white
                px-7 sm:px-8 py-3.5 sm:py-4
                rounded-md font-black
                text-[11px] sm:text-[12px]
                uppercase tracking-widest
                transition-all duration-300
                hover:scale-105 active:scale-95
                flex items-center gap-2
                shadow-md
              "
            >
              <span>Learn More About Us</span>

              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-3 h-3 -rotate-45 group-hover:rotate-0 transition-transform duration-300"
              >
                <path
                  fillRule="evenodd"
                  d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGES */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full lg:w-1/2 relative flex justify-center items-center mt-10 lg:mt-0"
        >
          <div className="relative">
            <motion.img
              src={heroCombined}
              alt="Global IT Team and Technology"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-contain max-w-sm sm:max-w-md md:max-w-lg"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;