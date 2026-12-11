import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Search, X } from "lucide-react";

import caseStudies from "../data/caseStudies";
import categories from "../data/categories";
import CaseStudyCard from "../components/CaseStudyCard";

const CategoryPill = ({ label, active, count, onClick }) => {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`group inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-150 ${
        active
          ? "bg-slate-900 text-white"
          : "text-slate-600 hover:bg-slate-100"
      }`}
    >
      {label}
      {count != null && (
        <span
          className={`rounded-full px-1.5 py-px text-xs tabular-nums ${
            active
              ? "bg-white/15 text-white/80"
              : "bg-slate-200/70 text-slate-500 group-hover:bg-slate-300/60"
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
};

const CaseStudies = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredCaseStudies = useMemo(() => {
    return caseStudies.filter((study) => {
      const matchCategory =
        selectedCategory === "All" ||
        study.category === selectedCategory;

      const keyword = search.toLowerCase();

      const matchSearch =
        study.title.toLowerCase().includes(keyword) ||
        study.industry.toLowerCase().includes(keyword) ||
        study.category.toLowerCase().includes(keyword);

      return matchCategory && matchSearch;
    });
  }, [selectedCategory, search]);

  return (

    
    <>


      <Helmet>
        <title>
          Case Studies | Swap Infotech
        </title>

        <meta
          name="description"
          content="Explore enterprise software case studies delivered by Swap Infotech across ERP, HRMS, Manufacturing, Healthcare, Education, CRM and Digital Transformation."
        />

        <meta
          name="keywords"
          content="Software Case Studies, ERP Development, HRMS, CRM, Manufacturing Software, Healthcare Software, Web Development Company"
        />

        <link
          rel="canonical"
          href="https://www.swapinfotech.com/case-studies"
        />
      </Helmet>

      {/* HERO */}

      

      {/* FILTER */}

      <section
        className={`sticky top-10 z-20 border-b border-slate-200/80 bg-white/80 pt-20 pb-4 backdrop-blur-md transition-shadow duration-300 ${
          isScrolled ? "shadow-sm shadow-slate-900/5" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:w-80">
            <Search
              size={17}
              strokeWidth={2}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search case studies"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-colors duration-150 hover:border-slate-300 focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-900/[0.04]"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full p-0.5 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-600"
              >
                <X size={14} strokeWidth={2.5} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <CategoryPill
              label="All"
              active={selectedCategory === "All"}
              onClick={() => setSelectedCategory("All")}
              count={caseStudies.length}
            />

            {categories.map((category) => (
              <CategoryPill
                key={category.id}
                label={category.name}
                active={selectedCategory === category.name}
                onClick={() => setSelectedCategory(category.name)}
                count={category.count}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="pb-12 pt-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {filteredCaseStudies.length} Case Studies
            </h2>
          </div>

          {filteredCaseStudies.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 py-20 text-center">
              <h3 className="text-3xl font-bold">No Case Study Found</h3>
              <p className="mt-4 text-slate-400">Try another keyword or category.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredCaseStudies.map((study) => (
                <CaseStudyCard key={study.id} study={study} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default CaseStudies;