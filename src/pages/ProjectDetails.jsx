import React from "react";
import { useParams, Link } from "react-router-dom";
import SEO from "../components/SEO";
import { DEFAULT_OG_IMAGE, ORGANIZATION, SITE_URL } from "../config/site";
import { breadcrumbList, webPageSchema } from "../utils/jsonLd";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, PROJECT_SPECIALS, THEME, PROJECT_DETAILS_CONTENT } from "../components/ProjectsData";
import {
  ShieldCheck,
  TrendingUp,
  SmilePlus,
  Mic,
  BarChart2,
  Brain,
  Shield,
  Zap,
  Users,
  Settings,
  ArrowLeft,
  Activity,
  CheckCircle2,
  Sparkles,
  Search,
  Globe,
  Lock,
  Cpu,
  Layers3,
  Lightbulb,
  AlertTriangle,
  CheckCircle,
  PlusCircle,
  Code,
  ExternalLink,
  MessageSquare // Added for messaging analytics paths
} from "lucide-react";

const ICONS = {
  phone: Mic,
  trendingup: TrendingUp,
  shieldcheck: ShieldCheck,
  mic: Mic,
  barchart: BarChart2,
  barchart2: BarChart2,
  brain: Brain,
  smileplus: SmilePlus,
  smile: SmilePlus,
  shield: Shield,
  zap: Zap,
  users: Users,
  settings: Settings,
  activity: Activity,
  check: CheckCircle2,
  sparkles: Sparkles,
  search: Search,
  scansearch: Search,
  globe: Globe,
  cpu: Cpu,
  python: Cpu,
  nodejs: Settings,
  aws: Globe,
  react: Layers3,
  openai: Sparkles,
  chatgpt: Sparkles,
  postgresql: Layers3,
  mongodb: Layers3,
  angular: Layers3,
  flutter: Layers3,
  matterport: Globe,
  twilio: Mic // Standardizing telecom layer lookup
};

const FLOATING_ICONS = {
  sapphire: [Brain, Cpu, Sparkles],
  goldPremium: [TrendingUp, Globe, Zap],
  emeraldLuxury: [Shield, Lock, ShieldCheck],
  royalPurple: [Brain, Zap, Sparkles],
  rubyRed: [ShieldCheck, Activity, Search],
  graphite: [Settings, BarChart2, Layers3]
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.05 + i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

const getProjectSpecials = (project) => {
  if (!project) return null;
  const specials = PROJECT_SPECIALS[project.slug || project.id];
  if (specials) return specials;

  // Resilient fallback logic if a slug lookup ever returns undefined
  const results = project.outcomes?.results || [];
  const bullets = results.map((r) => ({
    icon: r.icon || "check",
    text: `${r.title || ''}: ${r.description || ''}`,
  }));

  const words = (project.title || "").split(" ");
  return {
    themeColor: "sapphire",
    headingBefore: words.slice(0, 2).join(" "),
    headingHighlight: words[2] || "",
    headingAfter: words.slice(3).join(" ") || "Platform Architecture",
    subheading: project.tagline || project.shortDescription || "",
    bullets: bullets.length ? bullets : [{ icon: "check", text: project.tagline || "" }],
  };
};

function ProjectIcon({ name, className = "", size = 18, strokeWidth = 2 }) {
  const key = typeof name === "string" ? name.toLowerCase().replace(/[^a-z0-9]/g, "") : "";
  const Component = ICONS[key] || CheckCircle2;
  return <Component className={className} size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}

function HeroBackground({ theme, themeKey }) {
  const icons = FLOATING_ICONS[themeKey] || FLOATING_ICONS.sapphire;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${theme.grid || 'rgba(148,163,184,0.05)'} 1px, transparent 1px),
            linear-gradient(to bottom, ${theme.grid || 'rgba(148,163,184,0.05)'} 1px, transparent 1px)
          `,
          backgroundSize: "52px 52px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 10%, transparent 80%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 10% 15%, ${theme.blob1}25, transparent 45%),
            radial-gradient(ellipse 60% 50% at 90% 25%, ${theme.blob2}20, transparent 45%),
            radial-gradient(ellipse 50% 50% at 50% 90%, ${theme.blob3}15, transparent 40%)
          `,
        }}
      />
      {icons.map((Icon, i) => (
        <div
          key={i}
          className="absolute text-slate-400/20 hidden md:block"
          style={{
            top: `${15 + i * 22}%`,
            left: i === 1 ? undefined : `${8 + i * 12}%`,
            right: i === 1 ? "10%" : undefined,
            animation: `icon-float ${10 + i * 3}s ease-in-out ${i * 0.5}s infinite`,
          }}
        >
          <Icon size={28 + i * 6} strokeWidth={1.2} />
        </div>
      ))}
    </div>
  );
}

function BulletCard({ bullet, index, theme }) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.li
      custom={index + 2}
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className="group relative list-none transition-all duration-300 transform hover:-translate-y-0.5"
    >
      <div className={`absolute -inset-px rounded-2xl bg-gradient-to-r ${theme.line} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[2px]`} />
      <div className="relative flex items-center gap-4 rounded-2xl bg-white/70 backdrop-blur-md border border-slate-200/60 px-5 py-4 shadow-sm group-hover:shadow-md transition-all duration-300">
        <span className={`text-xl font-black tracking-tight tabular-nums ${theme.word || 'text-indigo-600'}`}>{num}</span>
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-white transition-colors`}>
          <ProjectIcon name={bullet.icon} size={18} className={theme.word} />
        </div>
        <p className="text-sm font-medium text-slate-600 leading-snug group-hover:text-slate-900 transition-colors flex-1 min-w-0">
          {bullet.text}
        </p>
      </div>
    </motion.li>
  );
}

function HeroImage({ project, theme, specials }) {
  return (
    <motion.div
      custom={1}
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className="relative w-full h-full flex items-center justify-center lg:justify-end"
    >
      <div className="relative w-full max-w-lg lg:max-w-xl aspect-[4/3] rounded-3xl p-2 bg-gradient-to-br from-white/80 to-slate-200/50 shadow-2xl border border-white/40 group overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
        <div className="relative w-full h-full rounded-[1.25rem] overflow-hidden bg-slate-950 border border-slate-900/10 shadow-inner">
          {project.heroImage ? (
            <>
              {/* ✅ CLS PREVENTION: aspect-ratio container + explicit dimensions + async decoding */}
              <img
                src={project.heroImage}
                alt={`${project.title} Corporate Product Ecosystem Presentation`}
                width="800"
                height="600"
                decoding="async"
                className="h-full w-full object-cover object-center scale-100 group-hover:scale-102 transition-transform duration-[1.2s] ease-out opacity-95 group-hover:opacity-100"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
            </>
          ) : (
            <div className="h-full w-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 to-slate-950 text-white p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-indigo-400">
                <Activity size={24} />
              </div>
              <p className="text-xs text-slate-400 font-semibold tracking-widest uppercase">Enterprise Blueprint View</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ProjectContentSection({ slug, theme }) {
  const content = PROJECT_DETAILS_CONTENT[slug];
  if (!content) return null;

  // Mapping tech stack IDs to clear, well-formatted string labels
  const getTechLabel = (tech) => {
    switch(tech.toLowerCase()) {
      case "nodejs": return "Node.js";
      case "aws": return "AWS Cloud";
      case "openai": return "OpenAI Integration";
      case "chatgpt": return "ChatGPT API";
      case "postgresql": return "PostgreSQL DB";
      case "mongodb": return "MongoDB Atlas";
      case "matterport": return "Matterport 3D";
      default: return tech.charAt(0).toUpperCase() + tech.slice(1);
    }
  };

  return (
    <section className="relative py-28 bg-white border-t border-slate-100" aria-label="Deep-dive Case Study Analysis">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* ================= CORE MANDATE & STRATEGY ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-slate-50/50 border border-slate-200/50 rounded-[2rem] p-8 md:p-14 mb-24"
        >
          <section className="w-full py-12 md:py-16 bg-white font-sans antialiased">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-start">
  
  {/* LEFT SIDE: Vision Pillar Module */}
  <div className="lg:col-span-5 space-y-4 sm:space-y-6 text-left lg:sticky lg:top-24">
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50/60 border border-amber-200/80 text-amber-900 backdrop-blur-sm shadow-sm">
      <Lightbulb size={13} className="text-amber-600 animate-pulse shrink-0" />
      <span className="text-[10px] font-black uppercase tracking-[0.15em] whitespace-nowrap">
        Business Alignment
      </span>
    </div>
    
    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-slate-950 leading-[1.2] lg:leading-[1.15]">
      Strategic Business Vision <br className="hidden xl:block" /> &amp; Project Goals
    </h2>
    
    <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed font-normal max-w-xl">
      We engineer scalable technical models engineered to streamline corporate workflows, eliminate architectural bottlenecks, and unlock measurable market performance.
    </p>
  </div>
  
  {/* RIGHT SIDE: Strategic Objectives Grid */}
  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 w-full">
    {content.businessVision?.map((item, idx) => (
      <div 
        key={idx} 
        className="group relative p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-slate-50/60 to-slate-50/20 border border-slate-200/60 hover:bg-white hover:border-indigo-500/80 hover:shadow-xl hover:shadow-indigo-950/[0.04] transition-all duration-300 transform-gpu hover:-translate-y-1 flex flex-col justify-between min-h-[150px] sm:min-h-[170px] lg:min-h-[180px] h-full"
      >
        {/* Accent Top Indicator Layer */}
        <div className="flex justify-between items-center w-full mb-3 sm:mb-4">
          <span className="text-[10px] font-black text-slate-400 tracking-wider uppercase group-hover:text-indigo-600 transition-colors">
            Objective {String(idx + 1).padStart(2, "0")}
          </span>
          
          {/* Always rendered but cleanly fades/shifts translation layers seamlessly on focus pointer loops */}
          <ArrowUpRight 
            size={16} 
            className="text-slate-400 opacity-0 md:opacity-20 group-hover:opacity-100 group-hover:text-indigo-500 transition-all duration-300 transform-gpu translate-y-1 group-hover:translate-y-0 shrink-0" 
          />
        </div>
        
        {/* Dynamic Content Slot */}
        <p className="text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed group-hover:text-slate-950 transition-colors flex-grow">
          {item}
        </p>
      </div>
    ))}
  </div>

</div>

      </div>
    </section>
        </motion.div>

        {/* ================= TRIPLE PIPELINE OVERVIEW ================= */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h3 className="text-2xl font-bold tracking-tight text-slate-950">Architecture Delivery Map</h3>
            <p className="text-sm text-slate-500 mt-2">Comprehensive mapping from legacy problems to structural, programmatic technical answers.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Problems */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white border border-slate-200/80 rounded-3xl p-8 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                  <div className="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-100">
                    <AlertTriangle size={18} />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 tracking-tight">Technical Bottlenecks</h4>
                </div>
                <ul className="space-y-4">
                  {content.problemStatement?.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                      <p className="text-xs text-slate-600 font-medium leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Solutions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-950 rounded-3xl p-8 text-white flex flex-col justify-between shadow-xl relative overflow-hidden border border-slate-900"
            >
              <div>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
                  <div className="p-2 rounded-xl bg-white/5 text-emerald-400 border border-white/10">
                    <CheckCircle size={18} />
                  </div>
                  <h4 className="text-base font-bold tracking-tight text-white">Engineered Resolution</h4>
                </div>
                <ul className="space-y-4">
                  {content.solutions?.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Zap size={12} className="mt-1 shrink-0 text-amber-400 fill-amber-400" />
                      <p className="text-xs text-slate-300 font-medium leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white border border-slate-200/80 rounded-3xl p-8 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                    <PlusCircle size={18} />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 tracking-tight">Measurable Ecosystem Value</h4>
                </div>
                <ul className="space-y-4">
                  {content.benefits?.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 text-[10px] font-bold mt-0.5">✓</div>
                      <p className="text-xs text-slate-700 font-semibold leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ================= PREMIUM DEPLOYMENT STACK ================= */}
        {content.techStack && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-t border-slate-200/60 pt-20"
          >
            <div className="flex flex-col md:flex-row gap-8 justify-between items-start mb-12">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 mb-3">
                  <Code size={12} />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Infrastructure Setup</span>
                </div>
                <h4 className="text-2xl font-bold text-slate-950 tracking-tight">Production Integration Stack</h4>
              </div>
              <p className="text-sm text-slate-500 max-w-md">
                An enterprise-focused distribution architecture, isolated for processing stability, minimal latency overhead, and elegant rendering speeds.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {content.techStack.map((tech, idx) => (
                <div key={idx} className="group flex flex-col p-6 rounded-2xl bg-slate-50 border border-slate-200/40 hover:bg-white hover:border-slate-300 transition-all duration-300">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-100 w-10 h-10 flex items-center justify-center text-slate-700 group-hover:text-slate-950 transition-colors shadow-sm mb-4">
                    <ProjectIcon name={tech} size={20} className={theme.word} />
                  </div>
                  <span className="text-xs font-bold text-slate-900 tracking-wide uppercase">
                    {getTechLabel(tech)}
                  </span>
                  <span className="text-[11px] text-slate-400 mt-1 font-medium">
                    {tech === "python" && "Data Logic Modeling"}
                    {tech === "nodejs" && "Asynchronous API Routing"}
                    {tech === "aws" && "Cloud Compute Clusters"}
                    {tech === "react" && "Declarative UI Framework"}
                    {!["python", "nodejs", "aws", "react"].includes(tech) && "Production Infrastructure"}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ================= RELATED PORTFOLIO ENGAGEMENTS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-t border-slate-200/60 pt-20 mt-24"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-800 mb-3">
                <Layers3 size={12} className="text-indigo-600" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Expertise Showcases</span>
              </div>
              <h4 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight">
                Explore More Engineering Solutions
              </h4>
            </div>
            
            <Link 
              to="/projects" 
              className="group flex items-center gap-2 text-xs font-black uppercase tracking-wider text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              View Full Portfolio 
              <ArrowUpRight size={16} className="transition-transform duration-300 transform-gpu group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* horizontal scroll grid layout container wrapper */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects
              .filter((p) => p.slug !== slug) // Filter out current project
              .slice(0, 3) // Cap at 3 recommended links
              .map((relatedProj, index) => {
                const specialsInfo = getProjectSpecials(relatedProj);
                const relatedThemeKey = specialsInfo?.themeColor || "sapphire";
                const relatedTheme = THEME[relatedThemeKey] || THEME.sapphire;

                return (
                  <div
                    key={relatedProj.slug || relatedProj.id}
                    className="group relative bg-slate-900 rounded-3xl overflow-hidden h-[360px] border border-slate-800 flex flex-col justify-end transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-950/10"
                  >
                    {/* Anchor layer router component targeting the detailed project link view */}
                    <Link to={`/projects/${relatedProj.slug}`} className="absolute inset-0 z-30" />

                    {/* Image Background */}
                    {relatedProj.heroImage && (
                      <img
                        src={relatedProj.heroImage}
                        alt={relatedProj.title}
                        className="absolute inset-0 w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-700 ease-out opacity-40 group-hover:opacity-50"
                        loading="lazy"
                        decoding="async"
                      />
                    )}

                    {/* Gradient Overlay Mask */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent z-10" />

                    {/* Card Interface Elements Overlay Grid */}
                    <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end h-full">
                      
                      {/* Floating Indicator Circle Element */}
                      <div className="absolute top-6 right-6 opacity-0 transform translate-y-[-10px] group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <div className="p-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white">
                          <ArrowUpRight size={16} />
                        </div>
                      </div>

                      {/* Accent Category Tag Indicator */}
                      <div className="mb-3">
                        <span className={`text-[9px] font-black tracking-widest uppercase px-2.5 py-1 rounded-md bg-white/10 border border-white/10 text-white`}>
                          Case Blueprint
                        </span>
                      </div>

                      {/* Module Header Description Block Stack */}
                      <div className="space-y-2">
                        <h5 className="text-white text-lg font-bold tracking-tight line-clamp-1 group-hover:text-indigo-400 transition-colors duration-200">
                          {relatedProj.title}
                        </h5>
                        <p className="text-slate-300 text-xs leading-relaxed line-clamp-2">
                          {relatedProj.tagline || relatedProj.shortDescription}
                        </p>
                      </div>

                      {/* Animated Interaction Anchor Timeline Rule */}
                      <div className="mt-4 h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
                        <div className={`w-0 h-full bg-gradient-to-r ${relatedTheme.line || 'from-indigo-500 to-purple-500'} group-hover:w-full transition-all duration-500 ease-out`} />
                      </div>

                    </div>
                  </div>
                );
              })}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="flex min-h-[80vh] items-center justify-center bg-slate-50 px-6" role="alert">
        <div className="text-center max-w-sm">
          <Layers3 className="mx-auto mb-4 text-slate-300" size={40} />
          <h1 className="text-xl font-bold text-slate-950 mb-2">Project Asset Not Found</h1>
          <p className="text-xs text-slate-500 mb-6">The requested case study portfolio entry could not be found or has been restructured.</p>
          <Link to="/projects" className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-slate-800 transition-colors">
            <ArrowLeft size={14} /> Back to Engagements
          </Link>
        </div>
      </section>
    );
  }

  const specials = getProjectSpecials(project);
  const themeKey = specials?.themeColor || "sapphire";
  const theme = THEME[themeKey] || THEME.sapphire;

  const projectUrl = `${SITE_URL}/projects/${project.slug}`;
  const projectDescription = `${project.tagline || project.title}`.substring(0, 160);
  const heroImageUrl =
    typeof project.heroImage === "string" && project.heroImage.startsWith("http")
      ? project.heroImage
      : project.heroImage
        ? `${SITE_URL}${project.heroImage.startsWith("/") ? project.heroImage : `/${project.heroImage}`}`
        : DEFAULT_OG_IMAGE;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.title,
    description: projectDescription,
    image: heroImageUrl,
    url: projectUrl,
    mainEntityOfPage: projectUrl,
    author: {
      "@type": "Organization",
      name: ORGANIZATION.legalName,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: ORGANIZATION.legalName,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: ORGANIZATION.logo,
      },
    },
  };

  const structuredDataJson = [
    webPageSchema({
      name: project.title,
      description: projectDescription,
      url: `/projects/${project.slug}`,
      type: "WebPage",
    }),
    breadcrumbList([
      { name: "Home", url: "/" },
      { name: "Projects", url: "/projects" },
      { name: project.title, url: `/projects/${project.slug}` },
    ]),
    articleSchema,
  ];

  return (
    <main className="relative min-h-screen bg-slate-50 overflow-hidden text-slate-900">
      <SEO
        title={project.title}
        description={projectDescription}
        canonical={projectUrl}
        image={heroImageUrl}
        type="article"
        jsonLd={structuredDataJson}
      />

      <HeroBackground theme={theme} themeKey={themeKey} />

      <style>{`
        @keyframes icon-float {
          0%, 100% { transform: translateY(0.5rem) rotate(0deg); }
          50% { transform: translateY(-0.5rem) rotate(3deg); }
        }
        @keyframes subtle-shine {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      {/* HERO REGION */}
      <section className="relative w-full pt-28 pb-20 px-6 md:px-12 max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                <Sparkles size={12} className={theme.word || 'text-indigo-500'} />
                <span>Production Engagement Blueprint</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.1]">
                {specials?.headingBefore}{" "}
                <span className={`bg-gradient-to-r ${theme.line || 'from-indigo-600 to-purple-600'} bg-[length:200%_auto] bg-clip-text text-transparent`} style={{ animation: "subtle-shine 6s ease infinite" }}>
                  {specials?.headingHighlight}
                </span>{" "}
                <span className="text-slate-900">{specials?.headingAfter}</span>
              </h1>
            </div>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl border-l-2 border-slate-300 pl-4">
              {specials?.subheading}
            </p>

            {project.liveUrl && (
              <div className="pt-2">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase bg-white border border-slate-200 hover:border-slate-400 text-slate-900 px-5 py-3 rounded-xl transition-all shadow-sm hover:shadow">
                  Launch Live Deployment <ExternalLink size={14} />
                </a>
              </div>
            )}

            <div className="pt-4 max-w-xl">
              <h2 className="sr-only">Key Strategic Achievements</h2>
              <ul className="grid grid-cols-1 gap-3">
                {specials?.bullets?.slice(0, 3).map((bullet, idx) => (
                  <BulletCard key={idx} bullet={bullet} index={idx} theme={theme} />
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <HeroImage project={project} theme={theme} specials={specials} />
          </div>

        </div>
      </section>

      {/* DETAILED DRILLDOWN ANALYSIS */}
      <ProjectContentSection slug={project.slug || project.id} theme={theme} />
    </main>
  );
}
       
