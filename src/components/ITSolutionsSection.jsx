import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, animate } from "framer-motion";
import { Plus, Minus, HelpCircle, Briefcase, DollarSign, MessageSquare, ShieldCheck } from "lucide-react";

// Images
import imgBgPattern from "../Assets/Images/imagebg.png";
import imgStep1 from "../Assets/Images/image_0.png";
import imgVideoCover from "../Assets/Images/image_1.png";
import imgStep2 from "../Assets/Images/image_5.png";
import imgStep3 from "../Assets/Images/image_6.png";
import imgMainMan from "../Assets/Images/image_7.png";

/* ---------- HELPER: CLIMBING COUNTER ---------- */



const Counter = ({ from, to, duration = 2 }) => {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(from, to, {
        duration: duration,
        ease: "easeOut",
        onUpdate: (value) => setCount(Math.round(value)),
      });
      return () => controls.stop();
    }
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}</span>;
};

/* ---------- Motion Variants ---------- */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const scaleFade = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};



/* ---------- FAQ Data ---------- */
const faqItems = [
  {
    question: "What papers needed for software development?",
    answer: "Initially, we require a brief project requirement document and a signed NDA to ensure your intellectual property remains secure throughout the journey.",
    icon: <ShieldCheck size={18} />
  },
  {
    question: "What is the budget limit for a new project?",
    answer: "We cater to projects ranging from MVP startup to enterprise-scale solutions. Our flexible pricing models ensure you get the best value for your specific budget.",
    icon: <DollarSign size={18} />
  },
  {
    question: "How to contact the development team?",
    answer: "You will have a dedicated Project Manager and access to a private Slack channel or Microsoft Teams for real-time collaboration and updates.",
    icon: <MessageSquare size={18} />
  },
  {
    question: "What type of company is measured?",
    answer: "We work across various industries including FinTech, Healthcare, and E-commerce, focusing on companies that value high-quality, scalable digital infrastructure.",
    icon: <Briefcase size={18} />
  },
];

const ITSolutionsSection = () => {
  const [openVideo, setOpenVideo] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);



  return (


    <section className="w-full font-sans overflow-x-hidden">

      {/* ================= TOP SECTION ================= */}
      <div
        className="relative text-white pt-16 sm:pt-20 sm:pb-64 px-4 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${imgBgPattern})` }}
      >
        <div className="absolute inset-0 bg-indigo-900/40 z-0 backdrop-blur-[2px]" />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-6xl mx-auto relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center mb-12"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-[#6b31ef] rounded-sm rotate-45" />
              <span className="text-[#6b31ef] text-xs font-black uppercase tracking-[0.2em]">
                Workflow
              </span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-4xl md:text-5xl font-black text-center leading-tight tracking-tight"
            >
              Get your IT solutions in
              <br className="hidden sm:block" /> 3 easy steps
            </motion.h2>
          </motion.div>


          <motion.div
            variants={container}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 relative"
          >


            <StepCard
              number="01"
              image={imgStep1}
              title="Understanding Your Story"
              description="We listen to the story and objectives of your brand, and conduct analysis to plan for successful partnering."
            />
            <StepCard
              number="02"
              image={imgStep2}
              title="Tailoring Software Solutions"
              description="We identify your software needs and quickly develop enhancements to provide improvements in e-commerce."
            />
            <StepCard
              number="03"
              image={imgStep3}
              title="Provide Ongoing Support"
              description="Our team of experts provides ongoing technical and marketing support to help maximize customer engagement."
            />
          </motion.div>
        </motion.div>
      </div>

      {/* ================= VIDEO SECTION ================= */}
      <motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="relative z-20 -mt-12 sm:-mt-60 px-4"
>
  <div className="max-w-5xl mx-auto relative group">
    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>

    {/* SAME RATIO CONTAINER */}
    <div className="relative rounded-[2rem] overflow-hidden shadow-2xl bg-white aspect-[21/9]">
      <img
        src={imgVideoCover}
        alt="Video"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
        <motion.button
          onClick={() => setOpenVideo(true)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl relative"
        >
          <div className="absolute inset-0 rounded-full bg-blue-600 animate-ping opacity-25"></div>
          <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8 ml-1">
            <path d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" />
          </svg>
        </motion.button>
      </div>
    </div>
  </div>
</motion.div>



     <AnimatePresence>
  {openVideo && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 z-[999] flex items-center justify-center px-4"
      onClick={() => setOpenVideo(false)}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-5xl aspect-[21/9] bg-black rounded-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={() => setOpenVideo(false)}
          className="absolute -top-10 right-0 text-white text-xl"
        >
          ✕
        </button>

        {/* YouTube */}
        <iframe
          className="w-full h-full"
          src="https://www.youtube.com/embed/IDEW8FmQVc0?autoplay=1"
          title="Mission Video"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        />
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>



      {/* ================= BOTTOM SECTION ================= */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="bg-[#fcfdff] pt-32 pb-24 px-4"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Collage */}
          <motion.div variants={scaleFade} className="relative w-full max-w-[500px] mx-auto h-[400px] sm:h-[500px]">
            <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#4f46e5_1.2px,transparent_1.2px)] [background-size:20px_20px]" />

            <div className="absolute top-0 left-0 w-[65%] z-10">
              {/* ✅ CLS PREVENTION: Explicit dimensions + async loading */}
              <img 
                src={imgStep1} 
                width="325"
                height="250"
                decoding="async"
                loading="lazy"
                className="w-full h-[250px] object-cover rounded-3xl shadow-2xl border-4 border-white" 
                alt="Professional consultation service step" 
              />
            </div>

            <div className="absolute bottom-0 right-0 w-[75%] z-20">
              {/* ✅ CLS PREVENTION: Explicit dimensions + async loading */}
              <img 
                src={imgMainMan} 
                width="375"
                height="300"
                decoding="async"
                loading="lazy"
                className="w-full h-[300px] object-cover rounded-3xl shadow-2xl border-[8px] border-white" 
                alt="Senior IT solutions expert" 
              />
            </div>

            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="absolute bottom-4 left-12 z-30
             w-36 h-36
             bg-indigo-600 text-white
             flex flex-col items-center justify-center
             shadow-2xl border-4 border-white rounded-2xl"
            >
              <p className="text-4xl font-black leading-none">
                <Counter from={0} to={25} />+
              </p>
              <p className="mt-1 text-[10px] uppercase font-bold tracking-widest text-center">
                Years of <br /> Expertise
              </p>
            </motion.div>

          </motion.div>

          {/* FAQ */}
          <div className="flex flex-col gap-4">
            {faqItems.map((item, i) => (
              <motion.div key={i} variants={fadeUp}>
                <AccordionItem
                  question={item.question}
                  answer={item.answer}
                  icon={item.icon}
                  isOpen={activeIndex === i}
                  onToggle={() =>
                    setActiveIndex(activeIndex === i ? null : i)
                  }
                />
              </motion.div>
            ))}
          </div>

        </div>
      </motion.div>
    </section>
  );
};

/* ===== ENHANCED HELPERS ===== */





const StepCard = ({ number, image, title, description }) => (
  <motion.div
    variants={scaleFade}
    whileHover={{ y: -12 }}
    className="group relative p-8 rounded-[3rem] transition-all duration-500 h-full flex flex-col items-center text-center overflow-hidden"
  >
    {/* --- CRAZY BACKGROUND EFFECTS --- */}
    {/* 1. Deep Glass Base */}
    <div className="absolute inset-0 bg-gradient-to-b from-white/[0.08] to-transparent backdrop-blur-2xl -z-10" />

    {/* 2. Animated Border Beam (The Glow) */}
    <div className="absolute inset-0 border border-white/10 group-hover:border-blue-500/50 transition-colors duration-500 -z-10 rounded-[3rem]" />

    {/* 3. Hidden Glowing Orb (Moves on Hover) */}
    <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-600/20 blur-[80px] group-hover:bg-indigo-500/40 transition-all duration-700 -z-20" />

    {/* --- IMAGE ASSET SECTION --- */}
    <div className="relative mb-10">
      {/* Floating Ring Effect */}
      <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-blue-600 via-purple-500 to-cyan-400 blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-500 animate-pulse" />

      <div className="relative p-1.5 rounded-[2.5rem] bg-white/10 border border-white/20 shadow-2xl overflow-hidden">
        <img
          src={image}
          className="w-36 h-36 object-cover rounded-[2.2rem] group-hover:scale-110 group-hover:rotate-2 transition-all duration-700"
          alt={title}
        />
      </div>

      {/* Floating Number Badge */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-5 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-blue-600 text-white rounded-full font-black text-xs shadow-[0_0_20px_rgba(37,99,235,0.8)] border-2 border-white/20 z-20"
      >
        PHASE {number}
      </motion.div>
    </div>

    {/* --- TEXT CONTENT --- */}
    <div className="relative z-10">
      <h4 className="text-xl font-black mb-4 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-300 transition-all duration-300 tracking-tight">
        {title}
      </h4>

      <p className="text-indigo-100/60 text-sm leading-relaxed font-medium transition-colors group-hover:text-indigo-100/90">
        {description}
      </p>

      {/* Subtle Bottom Glow Line */}
      <div className="mt-8 w-12 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>

    {/* Floating Decorative Particles */}
    <div className="absolute top-4 right-6 text-white/5 group-hover:text-blue-400/20 transition-colors">
      <svg width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="1" fill="currentColor" /><circle cx="10" cy="10" r="1.5" fill="currentColor" /><circle cx="30" cy="30" r="0.5" fill="currentColor" /></svg>
    </div>
  </motion.div>
);

const AccordionItem = ({ question, answer, icon, isOpen, onToggle }) => {
  return (
    <div
      className={`overflow-hidden transition-all duration-300 border rounded-2xl ${isOpen
          ? "bg-white border-blue-200 shadow-xl shadow-blue-500/5"
          : "bg-white/50 border-slate-100 hover:border-blue-100"
        }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left transition-all"
      >
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-xl transition-colors ${isOpen ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600"
            }`}>
            {icon}
          </div>
          <span className={`text-sm sm:text-base font-bold transition-colors ${isOpen ? "text-blue-600" : "text-slate-800"
            }`}>
            {question}
          </span>
        </div>

        <div className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""
          }`}>
          {isOpen
            ? <Minus size={18} className="text-blue-600" />
            : <Plus size={18} className="text-slate-400" />
          }
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-5 pb-6 pt-0 ml-14">
              <p className="text-slate-500 text-sm leading-relaxed border-l-2 border-blue-100 pl-4 italic">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


export default ITSolutionsSection;