import { Link } from "react-router-dom";
import { CheckCircle2, Sparkles } from "lucide-react";
import categories from "../data/categories";

const CaseStudyHero = ({ study }) => {
  if (!study) return null;

  const categoryMeta = categories.find(
    (item) =>
      item.name === study.category ||
      item.slug === study.categorySlug
  );

  const categoryLabel = categoryMeta?.name || study.category;

  const heroHeading =
    study.hero?.heading || study.title;

  const heroSubheading =
    study.hero?.subHeading || study.overview;

  const metrics = study.metrics || [
    {
      value: "99.2%",
      label: "Reading Accuracy",
    },
    {
      value: "70%",
      label: "Manual Work Reduced",
    },
    {
      value: "8 Weeks",
      label: "Implementation",
    },
    {
      value: "24/7",
      label: "Monitoring",
    },
  ];

  return (
    <section
      aria-labelledby="case-study-title"
      className="relative mt-8 flex min-h-[72vh] items-center overflow-hidden bg-[#F8FAFC]"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#E5E7EB_1px,transparent_1px),linear-gradient(to_bottom,#E5E7EB_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#ffffff,transparent_55%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-12 pb-6 sm:px-8 md:pt-20 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7"> 
            {categoryLabel && (
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#66717A] shadow-sm">
                <Sparkles size={14} />
                {categoryLabel}
              </div>
            )}

            <h1
              id="case-study-title"
              className="max-w-3xl text-3xl font-bold leading-[1.08] tracking-tight text-[#343A40] sm:text-4xl lg:text-[48px]"
            >
              {study.title}
            </h1>

            <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-[#4B535B] sm:text-lg">
              {heroHeading}
            </p>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#66717A] sm:text-base">
              {heroSubheading}
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href="#overview"
                className="rounded-xl bg-[#343A40] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#252A2E]"
              >
                Read Full Case Study
              </a>

              <Link
                to="/contact"
                className="rounded-xl border border-[#CBD0D4] bg-white px-5 py-3 text-center text-sm font-semibold text-[#454C52] transition hover:bg-[#F3F4F5]"
              >
                Schedule Consultation
              </Link>
            </div>

            <div className="mt-4 grid max-w-2xl grid-cols-2 gap-x-3 gap-y-3 border-t border-[#DDE1E4] pt-3 sm:grid-cols-4">
              {metrics.slice(0, 4).map((metric, index) => (
                <div key={index}>
                  <p className="text-2xl font-bold tracking-tight text-[#343A40] sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A858E]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-3xl border border-[#DDE1E4] bg-white p-4 shadow-[0_20px_60px_rgba(52,58,64,0.08)] sm:p-5 lg:p-6">
              <div className="mb-4">
                <h2 className="text-2xl font-bold tracking-tight text-[#343A40]">
                  Project Overview
                </h2>
              </div>

              <div className="space-y-0">
                {[
                  { label: "Industry", value: study.industry || "Healthcare" },
                  { label: "Client", value: "Medical Equipment Manufacturer" },
                  { label: "Engagement", value: "AI Product Development" },
                  { label: "Duration", value: study.duration || "12 Weeks" },
                  { label: "Deployment", value: "Cloud + Edge" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-3 border-b border-[#EEF0F2] py-2.5"
                  >
                    <span className="text-sm text-[#7A858E]">{item.label}</span>
                    <span className="text-right text-sm font-semibold text-[#454C52]">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7A858E]">
                  Business Goals
                </p>

                <div className="mt-3 space-y-2.5">
                  {[
                    "Reduce manual inspections",
                    "Increase operational accuracy",
                    "Enable real-time monitoring",
                    "Automate industrial reporting",
                  ].map((goal, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#59636B]" />
                      <span className="text-sm text-[#66717A]">{goal}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyHero;