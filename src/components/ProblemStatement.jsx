import { AlertTriangle, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const ProblemStatement = ({ problems }) => {
  return (
    <section className="relative py-12">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
          <AlertTriangle size={16} />
          Critical Challenges
        </div>

        <h2 className="mt-5 text-3xl font-bold text-slate-900 md:text-4xl">
          Problem Statement
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">
          Before transformation, the business faced several operational and
          technical roadblocks that limited growth.
        </p>
      </div>

      <div className="relative mx-auto max-w-5xl">
        <div className="absolute left-7 top-0 h-full w-px bg-gradient-to-b from-red-300 via-orange-300 to-transparent" />

        <div className="space-y-5">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              className="relative flex gap-5"
            >
              <div className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-orange-500 text-sm font-semibold text-white shadow-lg">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="group flex-1 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-red-200 hover:shadow-xl">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.28em] text-red-500">
                      Challenge {index + 1}
                    </span>

                    <p className="mt-2 text-base leading-7 text-slate-700">
                      {problem}
                    </p>
                  </div>

                  <ChevronRight
                    className="text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-red-500"
                    size={20}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;