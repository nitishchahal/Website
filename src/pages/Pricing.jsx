import React from "react";
import { Check, Shield, HelpCircle, ArrowRight, Star, Zap, Globe } from "lucide-react";
import PageHero from "../components/PageHero";
import heroBg from "../Assets/Images/hero1.png";

const plans = [

   {
    name: "Enterprise",
    subtitle: "Designed for Large Enterprises.",
    price: 39,
    features: [
      "Managed IT Services",
      "Migration Consultation",
      "Data Backup Recovery",
      "Cyber Security",
      "Priority 24/7 Support",
    ],
    highlighted: true,
    icon: Zap
  },
  {
    name: "Standard",
    subtitle: "Ideal for Growing Businesses.",
    price: 28,
    features: [
      "Managed IT Services",
      "Migration Consultation",
      "Data Backup Recovery",
      "Cyber Security",
      "24/7 Remote Support",
    ],
    icon: Globe
  },
 
];

const Pricing = () => {
  return (
    <div className="bg-white min-h-screen font-sans selection:bg-blue-100">
      <PageHero
        bgImage={heroBg}
        breadcrumb="HOME / PRICING"
        title="Pricing Plans"
      />

      <section className="max-w-7xl mx-auto px-6 py-24 relative">
        {/* 1. REFINED BACKGROUND TEXTURE */}
        <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
          <div className="absolute top-1/4 -right-20 w-[400px] h-[400px] bg-blue-400/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-1/4 -left-20 w-[300px] h-[300px] bg-indigo-400/5 blur-[100px] rounded-full" />
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: `radial-gradient(#4f46e5 0.5px, transparent 0.5px)`, backgroundSize: '20px 20px' }} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[2px] w-6 bg-blue-600 rounded-full" />
                <h4 className="text-blue-600 font-black uppercase tracking-[0.25em] text-[9px]">
                  STRATEGIC PRICING
                </h4>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1] tracking-tighter mb-6">
                Pricing that <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
                  drives growth.
                </span>
              </h2>

              <p className="text-slate-500 text-lg leading-relaxed font-light max-w-sm">
                Deploy enterprise-grade infrastructure with a pricing model that scales with your complexity.
              </p>
            </div>

            {/* TRUST ELEMENTS */}
            <div className="space-y-4 pt-8 border-t border-slate-100">
              {[
                { icon: Shield, title: "Military-Grade Security", desc: "AES-256 encryption at rest." },
                { icon: HelpCircle, title: "SLA Guaranteed", desc: "99.9% uptime with dedicated support." }
              ].map((item, i) => (
                <div key={i} className="flex gap-5 p-5 rounded-2xl transition-all duration-300 hover:bg-slate-50 group">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-all">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base mb-1">{item.title}</h4>
                    <p className="text-slate-500 text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT CARDS - REFINED DIMENSIONS */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 lg:pt-6">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`group relative rounded-[2.5rem] p-8 bg-white border transition-all duration-500 hover:-translate-y-2 flex flex-col h-full
                ${plan.highlighted 
                  ? "border-blue-500 shadow-[0_30px_60px_-15px_rgba(59,130,246,0.15)] ring-1 ring-blue-500/5 scale-105" 
                  : "border-slate-100 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.04)] hover:border-blue-200"}`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-slate-900 text-white text-[8px] font-black uppercase tracking-widest flex items-center gap-2">
                    <Star size={10} fill="#3b82f6" className="text-blue-500" /> RECOMMENDED
                  </div>
                )}

                {/* Plan Icon & Title */}
                <div className="flex items-center justify-between mb-8">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${plan.highlighted ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "bg-slate-50 text-slate-400"}`}>
                    <plan.icon size={20} />
                  </div>
                  <div className="text-right">
                    <h3 className="text-xl font-black text-slate-900 tracking-tighter">
                      {plan.name}
                    </h3>
                    <p className="text-[8px] font-black text-blue-600 uppercase tracking-widest">
                      {plan.subtitle.split(' ')[0]} PRO
                    </p>
                  </div>
                </div>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-5xl font-black text-slate-900 tracking-tighter">
                    ${plan.price}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                    /mo
                  </span>
                </div>

                {/* Interactive Divider */}
                <div className="h-[2px] w-full bg-slate-50 mb-8 overflow-hidden">
                    <div className="h-full w-8 bg-blue-600 rounded-full group-hover:translate-x-[200px] transition-transform duration-1000 ease-in-out" />
                </div>

                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-xs font-bold text-slate-600">
                      <div className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 ${plan.highlighted ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600"}`}>
                        <Check size={10} strokeWidth={4} />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className={`group/btn w-full py-5 rounded-2xl font-black text-[9px] uppercase tracking-[0.25em] transition-all duration-300 flex items-center justify-center gap-2 active:scale-95
                  ${plan.highlighted 
                    ? "bg-blue-600 text-white shadow-xl shadow-blue-100 hover:bg-slate-900" 
                    : "bg-slate-900 text-white shadow-lg shadow-slate-100 hover:bg-blue-600"}`}>
                  Purchase Plan <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;