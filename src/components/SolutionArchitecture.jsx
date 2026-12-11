import {
  ArrowRight,
  Blocks,
  CloudCog,
  Cpu,
  Database,
  Layers3,
  Rocket,
  Sparkles,
  Workflow,
} from "lucide-react";
import { motion } from "framer-motion";

const SolutionArchitecture = ({ solutions = [] }) => {
  const solutionIcons = [Layers3, Workflow, Cpu, CloudCog, Database, Rocket];

  return (
    <section className="relative py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.24em] text-cyan-700">
            <Sparkles size={14} />
            Solution Showcase
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
            Solution Architecture
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-slate-600 md:text-base">
            A focused breakdown of the implementation strategy, delivery model,
            and system design that transformed the business challenge into a
            scalable operating advantage.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {solutions.map((solution, index) => {
            const Icon = solutionIcons[index % solutionIcons.length];

            return (
              <motion.article
                key={`${solution}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-cyan-200 hover:shadow-xl"
              >
                <div className="absolute right-5 top-4 text-5xl font-black text-slate-100">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="relative">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
                    <Icon size={18} />
                  </div>

                  <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.28em] text-cyan-700">
                    Delivery Step {index + 1}
                  </div>

                  <p className="text-base leading-7 text-slate-700">
                    {solution}
                  </p>

                  
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SolutionArchitecture;
