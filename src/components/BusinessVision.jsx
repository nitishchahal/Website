import {
  ArrowRight,
  BadgeCheck,
  Compass,
  Lightbulb,
  Rocket,
  Sparkles,
  Target,
} from "lucide-react";
import { motion } from "framer-motion";

const BusinessVision = ({ vision }) => {
  const visionIcons = [Target, Lightbulb, Rocket, Compass, BadgeCheck, Sparkles];

  return (
    <section className="relative overflow-hidden rounded-[24px] border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-violet-50/40 p-5 md:p-7">
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-100 blur-3xl opacity-60" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-violet-100 blur-3xl opacity-50" />

      <div className="relative z-10">
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.24em] text-blue-700">
            <Sparkles size={14} />
            Strategy
          </div>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
            Business Vision
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-slate-600 md:text-base">
            A clear directional blueprint that aligns business intent, growth
            priorities, and long-term operating outcomes.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {vision.map((item, index) => {
            const Icon = visionIcons[index % visionIcons.length];

            return (
              <motion.article
                key={`${item}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl"
              >
               

                <div className="relative">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                    <Icon size={18} />
                  </div>

                  <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.28em] text-violet-700">
                    Vision Pillar {index + 1}
                  </div>

                  <p className="text-base leading-7 text-slate-700">{item}</p>

                  
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BusinessVision;