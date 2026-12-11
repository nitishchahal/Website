import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Clock3,
  Sparkles,
} from "lucide-react";

import technologies from "../data/technologies";

const getTechLabel = (tech) => {
  const rawValue =
    typeof tech === "string"
      ? tech
      : tech?.name || tech?.id || "";

  const normalizedKey = rawValue
    .toLowerCase()
    .trim();

  const aliases = {
    "react.js": "react",
    react: "react",
    "node.js": "node",
    node: "node",
    "rest api": "restApi",
    "rest-api": "restApi",
    aws: "aws",
    mysql: "mysql",
    angular: "angular",
    git: "git",
    html5: "html",
    html: "html",
    bootstrap: "bootstrap",
    "next.js": "nextjs",
    nextjs: "nextjs",
    "vue.js": "vue",
    vue: "vue",
    "express.js": "express",
    express: "express",
    mongodb: "mongodb",
    redis: "redis",
    docker: "docker",
    python: "python",
    "three.js": "three",
    three: "three",
    postgresql: "postgresql",
    elasticsearch: "elasticsearch",
    "tailwind css": "tailwind",
    tailwind: "tailwind",
    "mqtt protocol": "mqtt",
    mqtt: "mqtt",
    webrtc: "webrtc",
    "aws s3 & cloudfront": "awss3",
    "aws s3": "awss3",
    "aws-iot": "aws",
  };

  const resolvedKey =
    aliases[normalizedKey] ||
    normalizedKey.replace(/[^a-z0-9]+/g, "");

  const techMeta = technologies[resolvedKey];

  return techMeta?.name || rawValue;
};

const CaseStudyCard = ({ study }) => {
  return (
    <article
      className="
        group
        flex
        min-h-[590px]
        flex-col
        overflow-hidden
        rounded-[20px]
        border
        border-[#E5E7EB]
        bg-white
        shadow-[0_10px_30px_rgba(15,23,42,.06)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-[#CBD5E1]
        hover:shadow-[0_18px_45px_rgba(15,23,42,.10)]
      "
    >
      <div className="relative overflow-hidden">
        <img
          src={study.featuredImage}
          alt={study.title}
          loading="lazy"
          className="h-52 w-full object-cover transition duration-500 group-hover:brightness-95"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

        <div className="absolute left-4 top-4 rounded-full border border-[#CBD5E1] bg-[#EEF2FF] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#243B53] backdrop-blur">
          {study.category}
        </div>

        {study.featured && (
          <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-[#0F172A] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white">
            <Sparkles size={13} />
            Featured
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 space-y-3">
        <div>
          <h3 className="min-h-[36px] line-clamp-2 text-[22px] font-semibold leading-[1.2] tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-[#2563EB]">
            {study.title}
          </h3>

          <p className=" min-h-[62px] line-clamp-3 text-[14px] leading-6 text-slate-600">
            {study.overview}
          </p>
        </div>

        <div className="border-t border-[#E5E7EB]" />

        {study.metrics?.length > 0 && (
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Business Impact
            </p>

            <div className="grid grid-cols-3 gap-2.5">
              {study.metrics.slice(0, 3).map((item) => (
                <div
                  key={item.label}
                  className="flex h-24 flex-col items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-2 text-center"
                >
                  <h4 className="text-[24px] font-semibold tracking-tight text-slate-900">
                    {item.value}
                  </h4>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.14em] leading-4 text-slate-500">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-[#E5E7EB]" />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Industry
            </p>
            <div className="mt-2 flex items-center gap-2">
              <Building2 size={15} className="text-slate-400" />
              <span className="text-[14px] font-medium text-slate-700">
                {study.industry}
              </span>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Duration
            </p>
            <div className="mt-2 flex items-center gap-2">
              <Clock3 size={15} className="text-slate-400" />
              <span className="text-[14px] font-medium text-slate-700">
                {study.duration}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-auto border-t border-[#E5E7EB] pt-4">
          <Link
            to={`/case-studies/${study.slug}`}
            className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-tight text-slate-900 transition-all duration-300 group-hover:gap-4 hover:text-[#2563EB]"
          >
            View Case Study
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default CaseStudyCard;