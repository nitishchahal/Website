// import { motion } from "framer-motion";
// import ceoImage from "../Assets/Images/CEO (2).png";

// export default function AboutCEO() {
//   return (
//     <section className="relative py-24 bg-gradient-to-br from-surfaceSoft via-white to-indigoBg overflow-hidden">

//       {/* Background Decorative Blobs */}
//       <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-brand/10 rounded-full blur-[140px]" />
//       <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blueBright/10 rounded-full blur-[160px]" />

//       <div className="relative max-w-screen-2xl mx-auto px-6 lg:px-16 grid lg:grid-cols-2 gap-16 items-center">

//         {/* IMAGE SIDE */}
//         <div className="relative flex justify-center lg:justify-start">

//           {/* Soft Shape Behind Image */}
//           <div className="absolute w-[420px] h-[520px] bg-gradient-to-br from-brand/20 to-blueBright/20 rounded-[40%] blur-[60px]" />

//           {/* Floating Image */}
//           <motion.img
//             src={ceoImage}
//             alt="Paresh Goyal - CEO"
//             animate={{ y: [0, -10, 0] }}
//             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//             className="
//               relative
//               w-[320px]
//               md:w-[400px]
//               lg:w-[460px]
//               object-contain
//               drop-shadow-[0_30px_60px_rgba(0,0,0,0.35)]
//             "
//           />

//           {/* Founder Badge */}
//           <div className="absolute bottom-6 -right-6 bg-white/90 backdrop-blur-lg shadow-2xl px-6 py-3 rounded-xl border border-borderLight">
//             <p className="text-xs uppercase tracking-widest text-textSoft">
//               Founder & CEO
//             </p>
//             <p className="font-bold text-brand">Since 2017</p>
//           </div>
//         </div>

//         {/* CONTENT SIDE */}
//         <div className="bg-white/80 backdrop-blur-xl border border-borderLight p-12 rounded-3xl shadow-soft">

//           <p className="text-brand uppercase text-sm tracking-[0.35em] mb-4">
//             Leadership Spotlight
//           </p>

//           <h2 className="text-4xl lg:text-5xl font-black text-textPrimary mb-4">
//             About Our CEO
//           </h2>

//           <h3 className="text-2xl font-bold text-blueBright mb-2">
//             Paresh Goyal
//           </h3>

//           <p className="text-textMuted font-semibold mb-6 italic">
//             Think IT! Think Customer!
//           </p>

//           <div className="space-y-6 text-textSecondary leading-relaxed text-lg">
//             <p>
//               <span className="font-semibold text-textPrimary">
//                 Paresh Goyal
//               </span>{" "}
//               founded <span className="text-brand font-semibold">
//                 SWAP INFOTECH
//               </span>{" "}
//               in 2017 with strong vision and determination. What started in a
//               small room has now evolved into a growing IT enterprise.
//             </p>

//             <p>
//               After gaining experience in MNCs and working in the United
//               States, he returned to India to establish his own IT company in
//               Indore — driven by innovation and customer-centric values.
//             </p>

//             <p>
//               Customer satisfaction remains the foundation. Quality,
//               commitment, and continuous improvement define the company’s
//               journey forward.
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }




import React from "react";
import { motion } from "framer-motion";
import globe from "../Assets/Images/h1-bg1.png";
import heroCombined from "/Container.png";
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

const AboutSection = () => {
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 py-14 sm:py-16 lg:py-20 font-sans ">
     <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 bg-beige-500">

  {/* LEFT IMAGE */}
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, ease: "easeOut" }}
    className="w-full lg:w-1/2 relative flex justify-center items-center mb-10 lg:mb-0"
  >
    <motion.img
      src={globe}
      alt="Background Design"
     
   
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-60 w-[90%] max-w-md -z-10"
    />

    <motion.img
      src={heroCombined}
      alt="CEO Paresh Goyal"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="w-full h-auto object-contain max-w-sm rounded-lg"
    />
  </motion.div>

  {/* RIGHT CONTENT */}
  <motion.div
    variants={container}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    className="w-full lg:w-1/2 space-y-5"
  >
    <motion.h2
      variants={fadeUp}
      className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight"
    >
      About Our CEO
    </motion.h2>

    <motion.h3
      variants={fadeUp}
      className="text-xl sm:text-2xl font-bold text-blue-600"
    >
      PARESH GOYAL
    </motion.h3>

    <motion.p
      variants={fadeUp}
      className="text-sm uppercase tracking-widest text-gray-500 font-semibold"
    >
      Think IT! Think Customer!
    </motion.p>

    <motion.p
      variants={fadeUp}
      className="text-gray-600 text-base sm:text-lg leading-relaxed"
    >
       <span className="bg-gradient-to-r from-red-600 to-indigo-600 bg-clip-text text-transparent font-bold">
     Paresh Goyal
    </span> founded <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-bold">
  SWAP INFOTECH
    </span> in 2017 from a small room with a strong vision and determination. Today, the company operates from its own office in the IT Park, serving clients across India, the USA, the UK, Singapore, UAE, and Ireland.
    </motion.p>

    <motion.p
      variants={fadeUp}
      className="text-gray-600 text-base sm:text-lg leading-relaxed"
    >
      After gaining experience in MNCs and working in the United States,
      he returned to India to build his own IT company in Indore. Through
      dedication and perseverance, he built a successful enterprise with
      a turnover of two crores.
    </motion.p>

    <motion.p
      variants={fadeUp}
      className="text-gray-600 text-base sm:text-lg leading-relaxed"
    >
      Customer satisfaction remains our foundation. We never compromise
      on quality and continuously strive to deliver better solutions.
    </motion.p>
  </motion.div>

</div>

    </section>
  );
};

export default AboutSection;
