import React from "react";
import { motion } from "framer-motion";
import globe from "../Assets/Images/h1-bg1.png";
import heroCombined from "../Assets/Images/AboutHero.webp";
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
    <section className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 py-14 sm:py-16 lg:py-20 font-sans bg-white">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

        {/* LEFT CONTENT */}
     <motion.div
  variants={container}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, margin: "-100px" }}
  className="w-full lg:w-1/2 space-y-6"
>
 <motion.h2
  variants={fadeUp}
  className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight"
>
  Hello! We are{" "}
  <span>
    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
      SWAP
    </span>
    {" "}
    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
      INFOTECH
    </span>
    
  </span>
</motion.h2>


  <motion.h3
    variants={fadeUp}
    className="text-lg sm:text-xl font-semibold text-blue-600"
  >
    IT Software & Solutions Provider
  </motion.h3>

  <motion.p
    variants={fadeUp}
    className="text-gray-600 text-base sm:text-lg leading-relaxed"
  >
    <span className="bg-gradient-to-r from-red-600 to-indigo-600 bg-clip-text text-transparent font-bold">
     SWAP INFOTECH
    </span> is a global IT company delivering end-to-end software solutions 
    that help businesses operate efficiently and stay ahead in the marketplace.
  </motion.p>

  <motion.p
    variants={fadeUp}
    className="text-gray-600 text-base sm:text-lg leading-relaxed"
  >
    
    We specialize in Web & Mobile Development, Quality Assurance, 
    SharePoint & Office 365, SEO, and IT Consulting services tailored 
    to modern business needs.
  </motion.p>

  <motion.p
    variants={fadeUp}
    className="text-gray-600 text-base sm:text-lg leading-relaxed"
  >
    With a team of experienced designers, developers, and technology experts, 
    we partner with clients to transform ideas into scalable digital solutions 
    that drive real business growth.
  </motion.p>
</motion.div>


        {/* RIGHT IMAGES */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full lg:w-1/2 relative flex justify-center items-center mt-10 lg:mt-0"
        >
          <motion.img
            src={globe}
            alt="Globe Background"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-70 w-[90%] sm:w-full max-w-sm sm:max-w-md -z-10"
          />

          <div className="relative">
            <motion.img
              src={heroCombined}
              alt="Team and Technology"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="w-full h-auto object-contain max-w-sm sm:max-w-md md:max-w-lg"
            />

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.4 }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-5 -right-5 sm:-bottom-6 sm:-right-6 grid grid-cols-4 gap-2"
            >
              {[...Array(16)].map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 bg-blue-600 rounded-full"
                />
              ))}
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutSection;