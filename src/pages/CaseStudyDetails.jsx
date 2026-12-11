import { Navigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import caseStudies from "../data/caseStudies";

import CaseStudyHero from "../components/CaseStudyHero";
import TechStack from "../components/TechStack";
import RelatedCaseStudies from "../components/RelatedCaseStudies";
import BusinessVision from "../components/BusinessVision";
import ProblemStatement from "../components/ProblemStatement";
import SolutionArchitecture from "../components/SolutionArchitecture";
import BusinessBenefits from "../components/BusinessBenefits";
const CaseStudyDetails = () => {
  const { slug } = useParams();

  const study = caseStudies.find(
    (item) => item.slug === slug
  );

  if (!study) {
    return <Navigate to="/404" replace />;
  }

  return (
    <>
      <Helmet>
        <title>{study.seo?.title || study.title}</title>

        <meta
          name="description"
          content={study.seo?.description || study.overview}
        />

        <meta
          name="keywords"
          content={study.seo?.keywords ? study.seo.keywords.join(", ") : ""}
        />

        {study.seo?.canonical && (
          <link
            rel="canonical"
            href={study.seo.canonical}
          />
        )}

        <meta
          property="og:title"
          content={study.seo?.title || study.title}
        />

        <meta
          property="og:description"
          content={study.seo?.description || study.overview}
        />

        {study.seo?.ogImage && (
          <meta
            property="og:image"
            content={study.seo.ogImage}
          />
        )}

        <meta
          property="og:type"
          content="article"
        />
      </Helmet>

      {/* Hero */}

      <CaseStudyHero study={study} />

      {/* Overview */}

      <section
        id="overview"
        className="bg-gradient-to-b from-white via-slate-50 to-white py-6"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-600">
                Project Overview
              </span>

              <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                {study.title}
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                {study.overview}
              </p>

              <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                  Why this project matters
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {study.hero?.heading || "A practical solution built around measurable business impact"}
                </p>
                <p className="mt-2 leading-7 text-slate-600">
                  {study.hero?.subHeading || study.overview}
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/60 sm:p-6">
              <h3 className="text-2xl font-semibold text-slate-900">
                Project Information
              </h3>

              <div className="mt-5 space-y-4">
                <Info title="Industry" value={study.industry} />
                <Info title="Category" value={study.category} />
                <Info title="Duration" value={study.duration || "N/A"} />
                <Info title="Year" value={study.year || "N/A"} />
                <Info title="Status" value={study.status || "Completed"} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {study.metrics?.length > 0 && (
        <section className="bg-slate-900 py-12 text-white">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <h2 className="mb-8 text-center text-3xl font-bold tracking-tight">
              Key Impact & Metrics
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {study.metrics.map((metric, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-800 bg-slate-800/50 p-5 text-center shadow-sm"
                >
                  <div className="text-4xl font-extrabold text-blue-400">
                    {metric.value}
                  </div>
                  <div className="mt-2 text-sm font-medium uppercase tracking-wider text-slate-400">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Business Vision */}

      {study.businessVision?.length > 0 && (
  <BusinessVision vision={study.businessVision} />
)}

      {/* Problems */}

    {study.problemStatement?.length > 0 && (
  <ProblemStatement problems={study.problemStatement} />
)}

      {/* Solutions */}

      {study.solutions?.length > 0 && (
        <SolutionArchitecture
          solutions={study.solutions}
        />
      )}

      {/* Benefits */}

      {(() => {
        const benefitItems = study.benefits ?? study.businessBenefits ?? [];
        return benefitItems.length > 0 ? (
          <BusinessBenefits benefits={benefitItems} />
        ) : null;
      })()}

      

      {/* Technologies */}

      {study.technologies?.length > 0 && (
        <section className="bg-slate-50 py-12">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <TechStack stack={study.technologies} />
          </div>
        </section>
      )}

      {/* Related */}

      <RelatedCaseStudies
        currentStudy={study}
      />
    </>
  );
};

export default CaseStudyDetails;

/* ---------------------------------- */

const Info = ({ title, value }) => (
  <div className="flex items-center justify-between border-b border-slate-200 pb-4">
    <span className="text-slate-500">
      {title}
    </span>

    <span className="font-semibold text-slate-900">
      {value}
    </span>
  </div>
);

/* ---------------------------------- */

const Section = ({ title, items, variant = "default" }) => {
  const sectionStyles = {
    vision: {
      wrapper: "py-16 bg-sky-50",
      card: "rounded-2xl border border-sky-200 bg-white p-6 shadow-sm transition hover:shadow-lg",
      number: "bg-sky-600 text-white",
      text: "leading-7 text-slate-600",
      heading: "mb-10 text-4xl font-bold text-slate-900",
    },
    problem: {
      wrapper: "py-16 bg-slate-100",
      card: "rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:shadow-lg",
      number: "bg-slate-900 text-white",
      text: "leading-7 text-slate-700",
      heading: "mb-10 text-4xl font-bold text-slate-900",
    },
    solutions: {
      wrapper: "py-16 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white",
      card: "rounded-2xl bg-white/5 p-6 shadow-lg ring-1 ring-white/10 transition hover:shadow-xl",
      number: "bg-blue-400 text-slate-950",
      text: "leading-7 text-slate-100",
      heading: "mb-10 text-4xl font-bold text-white",
    },
    benefits: {
      wrapper: "py-16 bg-emerald-950 text-white",
      card: "rounded-2xl bg-emerald-900/90 p-6 shadow-lg ring-1 ring-white/10 transition hover:shadow-xl",
      number: "bg-emerald-300 text-emerald-950",
      text: "leading-7 text-slate-100",
      heading: "mb-10 text-4xl font-bold text-white",
    },
    default: {
      wrapper: "py-16",
      card: "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg",
      number: "bg-blue-600 text-white",
      text: "leading-7 text-slate-600",
      heading: "mb-10 text-4xl font-bold text-slate-900",
    },
  };

  const styles = sectionStyles[variant] || sectionStyles.default;

  return (
    <section className={styles.wrapper}>
      <div className="mx-auto max-w-7xl px-6">
        <h2 className={styles.heading}>{title}</h2>

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item, index) => (
            <div key={index} className={styles.card}>
              <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-full font-bold ${styles.number}`}>
                {index + 1}
              </div>

              <p className={styles.text}>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};