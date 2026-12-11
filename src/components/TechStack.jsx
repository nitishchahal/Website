import technologies from "../data/technologies";
import { ExternalLink, Code2 } from "lucide-react";

import {
  SiReact,
  SiNodedotjs,
  SiMysql,
  SiAngular,
  SiGit,
  SiHtml5,
  SiBootstrap,
  SiNextdotjs,
  SiVuedotjs,
  SiExpress,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiPython,
  SiThreedotjs,
  SiPostgresql,
  SiElasticsearch,
  SiTailwindcss,
  SiMqtt,
  SiWebrtc,
} from "react-icons/si";

import { FaAws } from "react-icons/fa";

/* ---------------- ICON MAP ---------------- */

const techIcons = {
  react: SiReact,
  node: SiNodedotjs,
  aws: FaAws,
  mysql: SiMysql,
  angular: SiAngular,
  git: SiGit,
  html: SiHtml5,
  bootstrap: SiBootstrap,
  nextjs: SiNextdotjs,
  vue: SiVuedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  redis: SiRedis,
  docker: SiDocker,
  python: SiPython,
  three: SiThreedotjs,
  postgresql: SiPostgresql,
  elasticsearch: SiElasticsearch,
  tailwind: SiTailwindcss,
  mqtt: SiMqtt,
  webrtc: SiWebrtc,

  awss3: FaAws,
  restApi: Code2,
};

/* ---------------- NORMALIZE ---------------- */

const normalizeTechKey = (value = "") => {
  const normalized = value.toLowerCase().trim();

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

  return (
    aliases[normalized] ||
    normalized.replace(/[^a-z0-9]+/g, "")
  );
};

/* ---------------- COMPONENT ---------------- */

const TechStack = ({ stack = [] }) => {
  const stackItems = Array.isArray(stack) ? stack : [];

  if (!stackItems.length) return null;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

      {/* HEADER */}
      <div className="mb-5 flex items-center gap-3">

        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900">
          <Code2 size={17} className="text-white" />
        </div>

        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Technology Stack
          </h2>

          <p className="text-xs text-slate-500">
            Technologies used to build this solution.
          </p>
        </div>

      </div>

      {/* COMPACT CARDS */}
      <div className="flex flex-wrap gap-3">

        {stackItems.map((item, index) => {

          const rawValue =
            typeof item === "string"
              ? item
              : item?.name || item?.id || "";

          const techKey = normalizeTechKey(rawValue);
          const tech = technologies[techKey];

          const label =
            tech?.name ||
            rawValue ||
            `Technology ${index + 1}`;

          const badgeText =
            tech?.id?.toUpperCase() ||
            techKey.toUpperCase() ||
            "TECH";

          const TechIcon =
            techIcons[techKey] || Code2;

          const cardContent = (
            <>
              {/* TOP */}
              <div className="flex items-center justify-between">

                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-slate-100">
                  <TechIcon
                    size={23}
                    style={{
                      color: tech?.color || "#475569",
                    }}
                  />
                </div>

                {tech?.website && (
                  <ExternalLink
                    size={13}
                    className="
                      text-slate-300
                      transition-colors
                      group-hover:text-slate-500
                    "
                  />
                )}

              </div>

              {/* NAME */}
              <h3 className="mt-2.5 text-sm font-semibold text-slate-800 truncate">
                {label}
              </h3>

              {/* BADGE */}
              <span
                className="
                  mt-1.5 inline-flex
                  w-fit rounded-full
                  px-2 py-0.5
                  text-[9px]
                  font-bold
                  tracking-wide
                "
                style={{
                  backgroundColor: tech
                    ? `${tech.color}12`
                    : "#f1f5f9",

                  color:
                    tech?.color ||
                    "#64748b",
                }}
              >
                {badgeText}
              </span>
            </>
          );

          /* LINK CARD */
          if (tech?.website) {
            return (
              <a
                key={`${label}-${index}`}
                href={tech.website}
                target="_blank"
                rel="noreferrer"
                className="
                  group
                  w-[150px]
                  rounded-xl
                  border border-slate-200
                  bg-slate-50/70
                  p-3
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:border-slate-300
                  hover:bg-white
                  hover:shadow-md
                "
              >
                {cardContent}
              </a>
            );
          }

          /* NORMAL CARD */
          return (
            <div
              key={`${label}-${index}`}
              className="
                group
                w-[150px]
                rounded-xl
                border border-slate-200
                bg-slate-50/70
                p-3
                transition-all duration-300
                hover:-translate-y-0.5
                hover:border-slate-300
                hover:bg-white
                hover:shadow-md
              "
            >
              {cardContent}
            </div>
          );
        })}

      </div>
    </section>
  );
};

export default TechStack;