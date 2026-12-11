import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import bg from "../Assets/Images/hero4.png"; 
import img1 from "../Assets/Images/image_05d37e.png";
import img2 from "../Assets/Images/image_7.png";
import img3 from "../Assets/Images/image_0.png";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Alex Rony",
    role: "UX Designer",
    img: img1,
    text: "Working with them has been a real pleasure. It doesn’t feel like an offshore operation – the team works as one unified force.",
  },
  {
    name: "Sarah Jenkins",
    role: "Product Lead",
    img: img2,
    text: "Very well thought out communication. Clear milestones and fast work. Even if the client is being careless, they stay patient.",
  },
  {
    name: "David Chen",
    role: "Founder",
    img: img3,
    text: "The level of technical expertise is unmatched. They helped us scale our infrastructure during a high-growth phase seamlessly.",
  }
];

const TestimonialsParallax = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={ref} className="relative py-24 overflow-hidden bg-[#07091e] font-sans">
      {/* PARALLAX BACKGROUND */}
    <motion.img
  src={bg}
  alt="Background"
  style={{ y: bgY }}
  className="absolute -top-20 left-0 w-full h-[140%] object-cover opacity-40"
 />


      {/* GRADIENT OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07091e]/90 via-transparent to-[#07091e]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* HEADER */}
       <div className="text-center mb-20">
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    className="flex items-center justify-center gap-2 mb-4"
  >
    <div className="w-2 h-2 bg-[#6b31ef] rounded-sm rotate-45" />
    <span className="text-[#6b31ef] text-xs font-black uppercase tracking-[0.2em]">
      Success Stories
    </span>
  </motion.div>

  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight"
  >
    What Our Clients <br />{" "}
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
      Say About Us
    </span>
  </motion.h2>
</div>


        {/* 3-COLUMN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-[1px] rounded-2xl transition-all duration-500 overflow-hidden"
            >
              {/* HIDDEN BORDER GLOW (Only visible on hover) */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* INNER GLASS CARD */}
              <div className="relative h-full bg-[#0d112b]/80 backdrop-blur-2xl rounded-[15px] p-7 flex flex-col justify-between border border-white/5">
                
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <Quote className="text-indigo-500/20 group-hover:text-indigo-400 transition-colors" size={32} />
                  </div>

                  <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8 italic">
                    "{item.text}"
                  </p>
                </div>

                {/* USER INFO */}
                <div className="flex items-center gap-4 mt-auto">
                  <div className="relative">
                    {/* ✅ CLS PREVENTION: Avatar dimensions + async loading */}
                    <img
                      src={item.img}
                      alt={`${item.name}, ${item.role}`}
                      width="40"
                      height="40"
                      decoding="async"
                      loading="lazy"
                      className="w-10 h-10 rounded-full object-cover border border-white/10 group-hover:border-indigo-500 transition-all duration-300"
                    />
                    <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-[6px] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm group-hover:text-indigo-300 transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsParallax;