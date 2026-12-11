import React from "react";
import { Link } from "react-router-dom";
import { projectsData } from "../components/ProjectsData";
import { Github, ExternalLink, Sparkles } from "lucide-react";

// Images
import bgPattern from "../Assets/Images/h1-bg03.png";

const RecentProjectsSection = () => {
  const projectsArray = Object.entries(projectsData)
    .slice(0, 3)
    .map(([slug, project]) => ({
      slug,
      ...project,
    }));

  return (
    <section className="relative w-full py-20 lg:py-32 bg-surface overflow-hidden selection:bg-bluePrimary/20 border-t font-sans">
      {/* BACKGROUND */}
      <div className="absolute top-0 right-0 z-0 opacity-40 pointer-events-none select-none">
        <img
          src={bgPattern}
          alt="Pattern"
          className="w-[300px] md:w-[700px] object-contain translate-x-1/4 -translate-y-1/4"
        />
      </div>

      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigoBg/50 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* HEADER */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-2 h-2 bg-brand rounded-sm rotate-45" />
          <span className="text-brand text-xs font-black uppercase tracking-[0.2em]">
            Latest Case Studies
          </span>
        </div>

        <h2 className="text-4xl md:text-6xl font-extrabold text-textPrimary leading-[1.1] tracking-tight text-center">
          Innovating Digital <br />
          <span className="text-transparent bg-clip-text bg-brand-text">
            Future Projects
          </span>
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
          {projectsArray.map((project) => (
            <div
              key={project.slug}
              className="group relative bg-surface rounded-[2.5rem] border border-borderMuted overflow-hidden
                         hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)]
                         transition-all duration-700 hover:-translate-y-3"
            >
              {/* IMAGE */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* CATEGORY */}
                <div className="absolute top-6 left-6 z-20">
                  <span className="px-4 py-1.5 rounded-full bg-surface/90 backdrop-blur-md
                                   border border-borderLight
                                   text-bluePrimary text-[10px] font-black uppercase tracking-widest shadow-sm">
                    {project.category || (project.info && project.info.category) || ""}
                  </span>
                </div>

                {/* HOVER ACTIONS */}
                <div className="absolute inset-0 bg-textPrimary/40 opacity-0
                                group-hover:opacity-100 backdrop-blur-[2px]
                                transition-all duration-500 z-10
                                flex items-center justify-center gap-4">
                  <button className="w-12 h-12 rounded-full bg-surface text-textPrimary
                                     flex items-center justify-center
                                     hover:bg-bluePrimary hover:text-white transition-all">
                    <Github size={20} />
                  </button>

                  <Link
                    to={`/projects/${project.slug}`}
                    className="w-12 h-12 rounded-full bg-bluePrimary text-white
                               flex items-center justify-center
                               hover:bg-surface hover:text-bluePrimary transition-all"
                  >
                    <ExternalLink size={20} />
                  </Link>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-8">
                <h3 className="text-2xl font-black text-textPrimary tracking-tight leading-tight
                               group-hover:text-bluePrimary transition-colors line-clamp-2">
                  {project.title}
                </h3>

                <p className="mt-4 text-textMuted text-sm leading-relaxed line-clamp-2 font-light">
                  {project.description ||
                    "A comprehensive deep-dive into full-stack architecture and optimized user experiences."}
                </p>

                {/* FOOTER */}
                <div className="flex items-center justify-between pt-8 mt-8 border-t border-borderLight">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="flex items-center gap-2 text-[11px] font-black
                               text-textPrimary uppercase tracking-[0.2em] group"
                  >
                    <span>View Case</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-3.5 h-3.5 -rotate-45
                                 group-hover:rotate-0 transition-transform duration-300"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>

                  <Sparkles
                    className="text-bluePrimary/20 group-hover:text-bluePrimary transition-colors"
                    size={18}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-3 px-10 py-5
                       bg-bluePrimary text-white rounded-2xl
                       font-black text-[10px] uppercase tracking-[0.3em]
                       transition-all shadow-xl shadow-borderLight
                       active:scale-95 group"
          >
            <span>View All Masterpieces</span>
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4 -rotate-45
                         group-hover:rotate-0 transition-transform duration-300"
            >
              <path
                fillRule="evenodd"
                d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RecentProjectsSection;
