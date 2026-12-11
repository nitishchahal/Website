import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import SEO from "./SEO";
import { SITE_URL } from "../config/site";
import { breadcrumbList, toAbsoluteUrl, webPageSchema } from "../utils/jsonLd";
import { 
  Target,
  Zap,
  Rocket,
  BarChart3,
  ShieldCheck,
  HelpCircle,
  Lightbulb,
  MessageCircle,
  Settings,
  ShieldAlert,
  Layers,
  Cpu,
  Building,
  ChevronRight
} from "lucide-react";

const ServiceDetailView = ({ data }) => {
  const [activeFaq, setActiveFaq] = useState(null);

  if (!data) return null;

  // Configuration maps for beautiful premium iconography tags
  const outcomeConfigs = [
    { icon: Target, color: "text-emerald-600", bg: "bg-emerald-50", border: "hover:border-emerald-200" },
    { icon: Zap, color: "text-amber-600", bg: "bg-amber-50", border: "hover:border-amber-200" },
    { icon: Rocket, color: "text-indigo-600", bg: "bg-indigo-50", border: "hover:border-indigo-200" },
    { icon: BarChart3, color: "text-rose-600", bg: "bg-rose-50", border: "hover:border-rose-200" },
    { icon: ShieldCheck, color: "text-blue-600", bg: "bg-blue-50", border: "hover:border-blue-200" },
  ];

  const faqIcons = [HelpCircle, Lightbulb, MessageCircle, Settings, ShieldAlert];
  const siteUrl = SITE_URL;
  const canonicalPath = data.seo?.canonical || `/services/${data.slug || ""}`;
  const canonicalUrl = `${siteUrl}${canonicalPath}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    "name": data.title,
    "serviceType": data.title,
    "description": data.seo?.metaDescription || data.desc,
    "provider": {
      "@type": "Organization",
      "name": "Swap Infotech",
      "url": siteUrl
    },
    "areaServed": ["US", "AE", "AU", "GB", "IN"]
  };

  const faqSchema = data.faqs && data.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faqs.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  } : null;


  const breadcrumbSchema = breadcrumbList([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: data.title, url: canonicalPath },
  ]);

  const seoImage = toAbsoluteUrl(data.heroImage || data.cardImage);
  const pageJsonLd = [
    webPageSchema({
      name: data.seo?.title || data.title,
      description: data.seo?.metaDescription || data.desc,
      url: canonicalPath,
    }),
    serviceSchema,
    breadcrumbSchema,
    faqSchema,
  ].filter(Boolean);

const navigate = useNavigate();
  return (
    
    <article className="flex-1 bg-white text-slate-900 relative selection:bg-blue-100 px-4 md:px-0 pt-24 md:pt-28 font-sans antialiased">
      
      <SEO
        title={data.seo?.title || data.title}
        description={data.seo?.metaDescription || data.desc}
        canonical={canonicalUrl}
        image={seoImage}
        keywords={data.seo?.keywords}
        jsonLd={pageJsonLd}
      />
      
      {/* Minimal Visual Ambient Backdrops */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-blue-100/30 to-indigo-100/20 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Hero Media Element */}
      <header className="relative group overflow-hidden rounded-2xl border border-slate-200/60 shadow-sm">
        {/* ✅ HERO OPTIMIZATION: Eager load + async decode for above-fold detail view */}
        <img
          src={data.heroImage || data.cardImage}
          alt={`${data.title} solution interface blueprint`}
          loading="eager"
          decoding="async"
          width="1200"
          height="450"
          className="w-full h-[260px] sm:h-[360px] md:h-[440px] object-cover transition-transform duration-[1.2s] ease-out transform-gpu group-hover:scale-[1.03]"
        />
        <div className="absolute top-4 left-4 z-20">
          <span className="px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-sm border border-slate-200/50 text-blue-600 text-xs font-bold tracking-wide shadow-sm">
            Enterprise Track
          </span>
        </div>
      </header>

      <div className="mt-10 max-w-5xl mx-auto">
        {/* Core Identity Area */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {data.title}
          </h1>
          <div className="mt-4 h-1 w-16 bg-blue-600 rounded-full" aria-hidden="true" />
        </div>

        {/* Responsive Dual Content Grid Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
          
          {/* Main Context Track */}
          <div className="lg:col-span-8 order-1 space-y-10">
            <section className="space-y-5">
              {data.intro?.map((text, i) => (
                <p key={i} className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                  {text}
                </p>
              ))}
            </section>

            {/* Curated Service Summary Frame */}
            {data.serviceOverview && (
              <section className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200/60 relative overflow-hidden">
                <div className="absolute -right-6 -top-6 text-slate-200/40 pointer-events-none select-none transform rotate-12" aria-hidden="true">
                  <span className="text-[140px] font-black leading-none">“</span>
                </div>
                <h2 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="h-1 w-4 bg-blue-500 rounded-full" /> Execution Concept
                </h2>
                <blockquote className="text-base sm:text-lg text-slate-800 leading-relaxed font-medium relative z-10 border-l-4 border-blue-600 pl-4">
                  {data.serviceOverview.content}
                </blockquote>
              </section>
            )}

            {/* Core Solutions Integration System */}
            {data.solutions?.items && (
              <section>
                <h2 className="text-xl font-bold text-slate-900 mb-6 tracking-tight flex items-center gap-2.5">
                  <Layers size={20} className="text-blue-600" aria-hidden="true" />
                  {data.solutions.heading}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {data.solutions.items.map((solution, i) => (
                    <div key={i} className="p-5 rounded-xl border border-slate-200/70 bg-white transition-all duration-200 hover:border-slate-300 hover:shadow-md hover:shadow-slate-100">
                      <h3 className="text-base font-bold text-slate-900 mb-2">{solution.title}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed">{solution.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Delivery Performance Outcomes Map */}
            {data.outcomes && (
              <section>
                <h2 className="text-xl font-bold text-slate-900 mb-6 tracking-tight">
                  Business Impact Goals
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.outcomes.map((item, i) => {
                    const config = outcomeConfigs[i % outcomeConfigs.length];
                    const Icon = config.icon;
                    return (
                      <div 
                        key={i} 
                        className={`flex items-center gap-4 p-4 rounded-xl border border-slate-200/60 bg-white shadow-sm ${config.border} transition-all duration-200 transform-gpu hover:scale-[1.01]`}
                      >
                        <div className={`${config.bg} p-2.5 rounded-xl shrink-0`}>
                          <Icon size={18} className={config.color} aria-hidden="true" />
                        </div>
                        <span className="text-slate-700 text-sm font-semibold">{item}</span>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Interactive Functional FAQ Accordion Block */}
            {data.faqs && (
              <section aria-label="Frequently Asked Questions" className="pt-4">
                <h2 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <span className="w-1 h-5 bg-blue-600 rounded-full" aria-hidden="true" />
                  FAQ Assessment
                </h2>
                <p className="text-sm text-slate-500 mb-6">{data.faqIntro}</p>
                
                <div className="space-y-3.5">
                  {data.faqs.map((item, i) => {
                    const isOpen = activeFaq === i;
                    const Icon = faqIcons[i % faqIcons.length];
                    return (
                      <div 
                        key={i} 
                        className={`rounded-xl border transition-all duration-300 ${
                          isOpen ? "border-blue-200 bg-blue-50/20 shadow-sm" : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <button
                          onClick={() => setActiveFaq(isOpen ? null : i)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between p-5 text-left outline-none"
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 shrink-0 ${
                              isOpen ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"
                            }`}>
                              <Icon size={18} aria-hidden="true" />
                            </div>
                            <span className={`text-base font-bold tracking-tight transition-colors duration-200 ${
                              isOpen ? "text-blue-900" : "text-slate-800"
                            }`}>
                              {item.question}
                            </span>
                          </div>
                          <div className={`transition-transform duration-300 p-1 text-slate-400 ${
                            isOpen ? "rotate-90 text-blue-600" : ""
                          }`}>
                            <ChevronRight size={18} aria-hidden="true" />
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: "easeInOut" }}
                            >
                              <div className="pb-5 px-5 sm:ml-14">
                                <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-inner border-l-4 border-l-blue-600">
                                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                                    {item.answer}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          {/* Strategic Aside Corporate Sidebar */}
          <aside className="lg:col-span-4 order-2 lg:order-2 space-y-6">
            
            {/* Native Technology Cluster Badge Widget */}
            {data.technologies && (
              <div className="rounded-2xl bg-slate-900 text-white p-6 shadow-sm">
                <h3 className="text-xs font-bold mb-4 uppercase tracking-wider flex items-center gap-2 text-blue-400">
                  <Cpu size={14} aria-hidden="true" />
                  {data.technologies.heading}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {data.technologies.items.map((tech, idx) => (
                    <span key={idx} className="bg-white/10 px-3 py-1 rounded-lg text-xs font-medium text-slate-200 transition-colors duration-150 hover:bg-white/15">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Capability Evaluation Value Module */}
            {data.whyChooseUs && (
              <div className="rounded-2xl bg-slate-50 border border-slate-200/60 p-6 shadow-sm">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white mb-4 shadow-md shadow-blue-600/10 font-bold text-sm">
                  ✓
                </div>
                <h3 className="text-xs font-bold text-slate-900 mb-4 uppercase tracking-wider">
                  {data.whyChooseUs.heading}
                </h3>
                <ul className="space-y-3">
                  {data.whyChooseUs.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-slate-600 text-sm font-medium leading-tight">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Industrial Target Scope Matrix */}
            {data.industriesServed && (
              <div className="rounded-2xl bg-slate-50 border border-slate-200/60 p-6 shadow-sm">
                <h3 className="text-xs font-bold text-slate-900 mb-4 uppercase tracking-wider flex items-center gap-2">
                  <Building size={14} className="text-blue-600" aria-hidden="true" />
                  {data.industriesServed.heading}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {data.industriesServed.items.map((industry, idx) => (
                    <span key={idx} className="bg-white border border-slate-200 text-slate-600 px-2.5 py-1 rounded-md text-xs font-medium">
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Action Dynamic Control Element */}
            <div className="pt-2">
  <button 
    type="button"
    onClick={() => navigate("/contact")}
    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-blue-600/10 transition-colors duration-200 transform-gpu active:scale-[0.99]"
  >
    {data.cta?.button || "Initiate Engagement"}
  </button>
</div>

          </aside>

        </div>
      </div>
    </article>
  );
};

export default ServiceDetailView;