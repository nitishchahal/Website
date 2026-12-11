import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, Sparkles } from "lucide-react";
import PageHero from "../components/PageHero";
import bg from "../Assets/Images/hero1.png";

const faqs = [
  { q: "What services do you provide?", a: "We provide end-to-end IT solutions including web development, mobile apps, UI/UX design, cloud services, and digital transformation." },
  { q: "How long does a typical project take?", a: "Project timelines vary, but most projects take between 2 to 8 weeks depending on complexity and scope." },
  { q: "Do you offer custom solutions?", a: "Yes, every solution we build is fully customized based on your business requirements and goals." },
  { q: "What technologies do you specialize in?", a: "We specialize in React, Next.js, Node.js, Tailwind CSS, Flutter, cloud platforms, and modern full-stack technologies." },
  { q: "Is post-launch support included?", a: "Absolutely. We provide ongoing maintenance, performance optimization, and technical support after launch." },
  { q: "How do you handle project communication?", a: "We maintain transparent communication via Slack, email, and weekly progress calls with clear milestones." },
  { q: "Can you work with international clients?", a: "Yes, we work with global clients across different time zones with flexible communication schedules." },
  { q: "How do I get started?", a: "Simply contact us through our website, share your requirements, and we’ll schedule a free consultation." }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const leftFAQs = faqs.slice(0, 4);
  const rightFAQs = faqs.slice(4, 8);

  return (
    <main className="bg-[#fcfdff]">
      {/* 1. HERO SECTION (Fixed: Moved outside the loop) */}
      <PageHero 
        bgImage={bg} 
        breadcrumb="HOME / FAQ" 
        title="Frequently Asked Questions" 
      />

      <section className="relative py-24 overflow-hidden">
        {/* Decorative Background Shapes */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-50/50 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-50/50 blur-[100px] rounded-full -z-10" />

        <div className="max-w-7xl mx-auto px-6">
          {/* HEADER */}
         <div className="text-center mb-20">
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="flex items-center justify-center gap-2 mb-4"
  >
    <div className="w-2 h-2 bg-[#6b31ef] rounded-sm rotate-45" />
    <span className="text-[#6b31ef] text-xs font-black uppercase tracking-[0.2em]">
      Support Center
    </span>
  </motion.div>

  <motion.h2 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="text-4xl md:text-6xl font-black text-slate-900 leading-tight tracking-tight"
  >
    Common{" "}
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
      Questions
    </span>
  </motion.h2>
</div>


          {/* 2 COLUMN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-5">
              {leftFAQs.map((item, i) => (
                <FAQItem key={i} item={item} isOpen={openIndex === i} onClick={() => setOpenIndex(openIndex === i ? null : i)} />
              ))}
            </div>
            <div className="space-y-5">
              {rightFAQs.map((item, i) => (
                <FAQItem key={i + 4} item={item} isOpen={openIndex === i + 4} onClick={() => setOpenIndex(openIndex === i + 4 ? null : i + 4)} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

/* ---------- PRO FAQ ITEM COMPONENT ---------- */

const FAQItem = ({ item, isOpen, onClick }) => {
  return (
    <motion.div 
      layout
      className={`group transition-all duration-500 rounded-3xl border ${
        isOpen 
        ? "bg-white border-indigo-200 shadow-[0_20px_50px_rgba(107,49,239,0.08)]" 
        : "bg-white/50 border-slate-100 hover:border-indigo-100"
      }`}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-7 text-left"
      >
        <div className="flex items-center gap-5">
          {/* Static Icon with active state */}
          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-500 ${
            isOpen ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : "bg-indigo-50 text-indigo-500"
          }`}>
            <HelpCircle size={20} strokeWidth={2.5} />
          </div>
          
          <h3 className={`font-black tracking-tight text-sm md:text-base transition-colors duration-300 ${
            isOpen ? "text-indigo-600" : "text-slate-800"
          }`}>
            {item.q}
          </h3>
        </div>

        <div className={`p-1.5 rounded-full transition-all duration-500 ${
          isOpen ? "bg-indigo-600 rotate-180" : "bg-slate-100"
        }`}>
          <ChevronDown size={16} className={isOpen ? "text-white" : "text-slate-400"} />
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-7 pb-8 ml-14">
              <div className="pl-6 border-l-2 border-indigo-100">
                <p className="text-slate-500 text-sm md:text-[15px] leading-relaxed italic">
                  {item.a}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default FAQSection;