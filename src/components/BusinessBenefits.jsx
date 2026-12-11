import { motion } from "framer-motion";
import {
  TrendingUp,
  ShieldCheck,
  Clock3,
  Wallet,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const icons = [
  TrendingUp,
  ShieldCheck,
  Clock3,
  Wallet,
  Sparkles,
];

export default function BusinessBenefits({ benefits = [] }) {
  return (
    <section className="relative overflow-hidden py-12">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
            Business Impact
          </span>

          <h2 className="mt-5 text-3xl font-bold text-slate-900 md:text-4xl">
            Business Benefits
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-600 md:text-base">
            The implemented solution delivered measurable improvements across
            operational efficiency, customer experience, and long-term business
            scalability.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[360px_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[24px] bg-slate-900 p-6 text-white"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <TrendingUp size={26} />
            </div>

            <h3 className="mt-6 text-2xl font-bold">Business Value</h3>

            <p className="mt-4 leading-7 text-slate-300">
              Every solution contributed to stronger business performance,
              streamlined workflows, improved customer satisfaction, and a
              scalable digital foundation.
            </p>

            <div className="mt-8 flex items-center gap-3 font-semibold text-blue-300">
              Long-Term ROI
              <ArrowUpRight size={18} />
            </div>
          </motion.div>

          <div className="space-y-4">
            {benefits.map((benefit, index) => {
              const Icon = icons[index % icons.length];

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={20} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-base font-semibold text-slate-900">
                        Benefit {String(index + 1).padStart(2, "0")}
                      </h4>

                      <ArrowUpRight
                        className="text-slate-300 transition group-hover:text-blue-600 group-hover:translate-x-1"
                        size={18}
                      />
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {benefit}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}