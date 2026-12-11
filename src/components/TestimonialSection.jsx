import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Images
import imgWomanMobile from "../Assets/Images/Testi1.png";
import testi2 from "../Assets/Images/Testi2.png";
import testi3 from "../Assets/Images/Testi3.png";
import imgManLaptop from "../Assets/Images/image_05d362.png";

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
    filter: "blur(4px)",
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)",
  },
  exit: (direction) => ({
    x: direction > 0 ? -100 : 100,
    opacity: 0,
    filter: "blur(4px)",
  }),
};

const testimonials = [
  {
    text: "Swap Infotech delivered a scalable enterprise platform with clean architecture and dependable execution across our international teams.",
    name: "James K",
    role: "Technology Consultant",
    avatar: testi3,
    rating: 5,
  },
  {
    text: "Their engineers combined AI expertise with pragmatic cloud delivery—communication was clear and milestones were met on schedule.",
    name: "Sarah M",
    role: "Product Manager",
    avatar: imgWomanMobile,
    rating: 5,
  },
  {
    text: "From discovery to production, Swap Infotech helped us ship faster with maintainable code and measurable business outcomes.",
    name: "David R",
    role: "Startup Founder",
    avatar: testi2,
    rating: 5,
  },
];

const TestimonialSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  // ✅ Fixed interval (runs once)
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const active = testimonials[activeIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center px-6 md:px-12 lg:px-20 py-20 overflow-hidden">

      {/* LEFT COLLAGE */}
      <div className="relative flex items-center justify-center lg:justify-start min-h-[380px] lg:min-h-[460px]">

        {/* Background dots */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(var(--tw-color-indigoPrimary) 1.5px, transparent 1.5px)",
            backgroundSize: "30px 30px",
          }}
        />

        {/* First Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative lg:absolute lg:top-0 lg:left-0 xl:left-32 z-10 w-[220px] sm:w-[260px] md:w-[280px]"
        >
          <img
            src={imgWomanMobile}
            alt="Client"
            className="w-full h-[300px] sm:h-[340px] md:h-[380px] object-cover rounded-3xl shadow-2xl border-2 border-indigoBg"
          />
        </motion.div>

        {/* Second Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative lg:absolute lg:bottom-4 lg:left-[200px] xl:left-72 z-20 w-[200px] sm:w-[240px] md:w-[260px] -mt-16 lg:mt-0"
        >
          <img
            src={imgManLaptop}
            alt="Client"
            className="w-full h-[260px] sm:h-[300px] md:h-[320px] object-cover rounded-3xl rounded-tr-[4rem]"
          />
        </motion.div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="flex flex-col">

        {/* Label */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-brand rounded-sm rotate-45" />
          <span className="text-brand text-xs font-black uppercase tracking-[0.2em]">
            Testimonials
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-textPrimary leading-tight mb-8">
          Hear What Our Global <br className="hidden sm:block" /> Clients Say
        </h2>

        {/* Stars */}
        <div className="flex gap-1 mb-8">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              viewBox="0 0 24 24"
              fill="currentColor"
              className={`w-5 h-5 ${
                i < active.rating ? "text-amber-400" : "text-borderLight"
              }`}
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          ))}
        </div>

        {/* Testimonial Content */}
        <div className="relative min-h-[220px] mb-10">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              <p className="text-textSecondary text-base sm:text-lg md:text-xl leading-relaxed font-medium italic mb-8">
                "{active.text}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={active.avatar}
                  alt={active.name}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-indigoBg shadow-lg"
                />
                <div>
                  <h5 className="font-bold text-textPrimary text-lg">
                    {active.name}
                  </h5>
                  <p className="text-xs sm:text-sm font-bold text-indigoPrimary uppercase tracking-wide">
                    {active.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex items-center gap-3 mt-4">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > activeIndex ? 1 : -1);
                setActiveIndex(i);
              }}
              className={`transition-all duration-500 rounded-full ${
                i === activeIndex
                  ? "w-8 h-2 bg-indigoPrimary"
                  : "w-2 h-2 bg-borderLight hover:bg-indigoSoft"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlider;
