import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import caseStudies from "../data/caseStudies";
import categories from "../data/categories";
import CaseStudyCard from "./CaseStudyCard";

const RelatedCaseStudies = ({ currentStudy }) => {
  if (!currentStudy) return null;

  const currentCategory = categories.find(
    (item) => item.name === currentStudy.category || item.slug === currentStudy.categorySlug
  );
  const currentCategorySlug = currentStudy.categorySlug || currentCategory?.slug;

  const relatedStudies = caseStudies
    .filter((study) => {
      const studyCategory = categories.find(
        (item) => item.name === study.category || item.slug === study.categorySlug
      );
      const studyCategorySlug = study.categorySlug || studyCategory?.slug;

      return studyCategorySlug === currentCategorySlug && study.id !== currentStudy.id;
    })
    .slice(0, 3);

  if (!relatedStudies.length) return null;

  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-600">
              More Success Stories
            </span>

            <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
              Related Case Studies
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">
              Discover similar enterprise solutions we've delivered for
              businesses across different industries.
            </p>
          </div>

          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
          >
            View All
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {relatedStudies.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedCaseStudies;