import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

// Images
import step1 from "../Assets/Images/image_0.png";
import step2 from "../Assets/Images/image_5.png";
import step3 from "../Assets/Images/image_6.png";

const steps = [
  {
    id: "01",
    title: "Understanding Your Story",
    desc: "We listen to the story and objectives of your brand, and conduct analysis to plan for successful partnering.",
    img: step1,
  },
  {
    id: "02",
    title: "Tailoring Software Solutions",
    desc: "We identify your software needs and quickly develop enhancements to provide you with improvements in e-commerce and digital marketing.",
    img: step2,
  },
  {
    id: "03",
    title: "Provide Ongoing Support",
    desc: "Our team of experts provides ongoing technical and marketing support to help you maximize customer engagement and sales.",
    img: step3,
  },
];

const scaleFade = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

const WorkingProcess = () => {
  return (
    <section className="w-full bg-white py-28">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* HEADER */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <div className="w-2 h-2 bg-[#6b31ef] rounded-sm rotate-45" />
            <span className="text-[#6b31ef] text-xs font-black uppercase tracking-[0.2em]">
              Working Process
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight"
          >
            Get your IT solutions in <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
              3 easy steps
            </span>
          </motion.h2>
        </div>

        {/* PROCESS GRID */}
        <div className="relative grid md:grid-cols-3 gap-[110px]">

          {steps.map((step, index) => (
            <StepCard
              key={step.id}
              number={step.id}
              image={step.img}
              title={step.title}
              description={step.desc}
              index={index}
            />
          ))}

         

        </div>
      </div>
    </section>
  );
};

export default WorkingProcess;

/* ===== PREMIUM GLASS CARD ===== */

const StepCard = ({ number, image, title, description, index }) => (
  <motion.div
    variants={scaleFade}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    whileHover={{ y: -10 }}
    transition={{ duration: 0.4, delay: index * 0.15 }}
    className="
      group relative p-8 rounded-[3rem] 
      h-full flex flex-col items-center text-center 
      bg-white/60 backdrop-blur-xl
      border border-slate-200
      shadow-[0_20px_40px_-15px_rgba(0,0,0,0.12)]
      hover:shadow-[0_30px_70px_-15px_rgba(99,102,241,0.35)]
      transition-all duration-500
    "
  >
    {/* Glow orb */}
    <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#6b31ef]/20 blur-[80px] group-hover:bg-indigo-500/40 transition-all duration-700 -z-10" />

    {/* IMAGE */}
    <div className="relative mb-10">
      <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-[#6b31ef] via-indigo-500 to-cyan-400 blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
      
      <div className="relative p-1.5 rounded-[2.5rem] bg-white border border-slate-200 shadow-2xl overflow-hidden">
        {/* ✅ CLS PREVENTION: Explicit dimensions + async loading */}
        <img 
          src={image}
          width="144"
          height="144"
          decoding="async"
          loading="lazy"
          className="w-36 h-36 object-cover rounded-[2.2rem] group-hover:scale-110 group-hover:rotate-2 transition-all duration-700" 
          alt={title}
        />
      </div>

      {/* Floating badge */}
      <motion.div 
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="
          absolute -bottom-5 left-1/2 -translate-x-1/2 
          px-5 py-1.5 bg-gradient-to-r 
          from-[#6b31ef] to-indigo-600 
          text-white rounded-full font-black text-xs 
          shadow-[0_0_20px_rgba(99,102,241,0.8)] 
          border-2 border-white
        "
      >
        PHASE {number}
      </motion.div>
    </div>

    {/* TEXT */}
    <h4 className="text-xl font-black mb-4 text-slate-900 
                   group-hover:text-transparent 
                   group-hover:bg-clip-text 
                   group-hover:bg-gradient-to-r 
                   group-hover:from-indigo-600 
                   group-hover:to-cyan-500 
                   transition-all duration-300 tracking-tight">
      {title}
    </h4>
    
    <p className="text-slate-500 text-sm leading-relaxed font-medium 
                  group-hover:text-slate-700 transition-colors">
      {description}
    </p>

    {/* Bottom glow line */}
    <div className="mt-8 w-12 h-1 
                    bg-gradient-to-r from-transparent via-[#6b31ef] to-transparent 
                    mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  </motion.div>
);
