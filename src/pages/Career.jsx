import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Briefcase,
  MapPin,
  ArrowRight,
  Award,
  Users,
  PieChart,
  Globe,
  Activity,
  Zap,
  Building2,
  Bookmark,
} from "lucide-react";
import PageHero from "../components/PageHero";
import bg from "../Assets/Images/hero1.webp";
import SEO from "../components/SEO";
import { breadcrumbList, webPageSchema } from "../utils/jsonLd";
import { ORGANIZATION, SITE_URL } from "../config/site";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const CareerSection = () => {
  const responsibilityIcons = [
    { icon: Activity, color: "text-blue-600", bg: "bg-blue-50" },
    { icon: Globe, color: "text-emerald-600", bg: "bg-emerald-50" },
    { icon: PieChart, color: "text-amber-600", bg: "bg-amber-50" },
    { icon: Users, color: "text-indigo-600", bg: "bg-indigo-50" },
  ];

  const jobs = [
    // 1️⃣ Shopify Catalogue Manager
    {
      title: "Shopify Catalogue Manager",
      location: "Indore",
      icon: Briefcase,
      description:
        "We are looking for an experienced Shopify Catalogue Manager to join our team. If you are detail-oriented, skilled in managing product catalogues, and passionate about e-commerce growth, this role is for you.",
      responsibilities: [
        "Manage and optimise Shopify product catalogue (creation, categorisation, SEO)",
        "Ensure accurate product information (titles, descriptions, pricing, images, stock)",
        "Coordinate with design, content & marketing teams for catalogue updates",
        "Handle bulk uploads/edits using Shopify tools and third-party apps",
        "Monitor performance & recommend improvements for better conversion",
        "Stay updated with Shopify features & e-commerce best practices",
      ],
      requirements: [
        "4–6 years of e-commerce catalogue management experience",
        "Strong knowledge of Shopify Admin & basic Liquid",
        "Hands-on experience with bulk uploads, CSV & inventory syncing",
        "Understanding of SEO, taxonomy & merchandising strategies",
        "Familiarity with Google Analytics & Shopify Reports",
      ],
    },

    // 2️⃣ Sr. BDE (Bidding)
    {
      title: "Sr. Business Development Executive (Bidding)",
      location: "Indore",
      icon: Building2,
      description:
        "We are looking for a highly skilled and proactive Online Bidder with 2–5 years of experience in IT service bidding. The ideal candidate must be excellent at working on major bidding platforms and generating business from USA, Australia, Europe & UK markets.",
      responsibilities: [
        "Bid professionally on Upwork, Freelancer, PeoplePerHour, Fiverr, Guru etc.",
        "Build & optimize company profiles on bidding portals",
        "Prepare clear, compelling & customized proposals",
        "Connect directly with decision-makers & convert leads into projects",
        "Use LinkedIn & social media for lead generation & networking",
        "Manage full sales lifecycle — bidding, negotiation, closing",
        "Maintain bidding reports, lead conversions & weekly updates",
        "Work in USA, Australia, Europe, UK & NZ time zones",
      ],
      requirements: [
        "2–5 years strong bidding experience",
        "Excellent communication skills",
        "Strong understanding of IT services (Web, Mobile, CRM/ERP)",
        "Experience generating business from international markets",
        "Good knowledge of staff augmentation model",
        "Bachelor’s degree in IT, Business or Marketing",
      ],
    },

    // 3️⃣ Sr. BDE (Full Sales Role)
    {
      title: "Sr. Business Development Executive (Direct Sales)",
      location: "Indore",
      icon: Bookmark,
      description:
        "We are seeking a dynamic IT Services Business Development Executive with a proven international sales track record. This role focuses on end-to-end sales, revenue generation, and managing global clients.",
      responsibilities: [
        "Present, promote and sell IT products/software development services",
        "Manage complete sales cycle from engagement to contract closure",
        "Develop strategic sales plans for USA, Australia, Europe & UK markets",
        "Cold calling, email outreach & LinkedIn lead generation",
        "Identify new business opportunities through market research",
        "Build partnerships with small/medium IT companies",
        "Work on staff augmentation model (domestic & international)",
        "Prepare tailored sales presentations & proposals",
        "Participate in events & manage back-end coordination",
      ],
      requirements: [
        "2–5 years proven IT services sales experience",
        "Strong negotiation & influencing skills",
        "Mandatory experience handling international clients",
        "Familiarity with CRM tools & sales automation platforms",
        "Knowledge of AI tools to speed up processes",
        "Good to have passport",
        "Ability to explain offshore sales models clearly",
      ],
    },
  ];

  const jobPostingSchema = {
    "@context": "https://schema.org",
    "@graph": jobs.map((job) => ({
      "@type": "JobPosting",
      title: job.title,
      description: job.description,
      hiringOrganization: {
        "@type": "Organization",
        name: ORGANIZATION.legalName,
        sameAs: SITE_URL,
        logo: ORGANIZATION.logo,
      },
      jobLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Indore",
          addressRegion: "MP",
          addressCountry: "IN",
        },
      },
      employmentType: "FULL_TIME",
      applicantLocationRequirements: {
        "@type": "Country",
        name: "IN",
      },
    })),
  };

  return (
    <>

     <SEO
        title="Careers at Swap Infotech"
        description="Explore career opportunities at Swap Infotech. Join our team of software developers, AI engineers, and cloud experts building innovative global technology solutions."
        canonical={`${SITE_URL}/careers`}
        jsonLd={[
          webPageSchema({
            name: "Careers at Swap Infotech",
            description:
              "Explore career opportunities at Swap Infotech for software developers, AI engineers, and cloud experts.",
            url: "/careers",
          }),
          breadcrumbList([
            { name: "Home", url: "/" },
            { name: "Careers", url: "/careers" },
          ]),
          jobPostingSchema,
        ]}
      />

      <PageHero
        bgImage={bg}
        breadcrumb="HOME / CAREERS"
        title="Build Your Future"
      />

      <section className="bg-white py-16 lg:py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">

          {/* HEADER */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-6">
              <Zap size={14} /> We're Expanding
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
              We Are <span className="text-blue-600">Hiring</span>
            </h2>
          </motion.div>

          {/* GRID */}
          <div className="grid md:grid-cols-2 gap-8">

            {jobs.map((job, index) => {
              const Icon = job.icon;

              return (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className={`bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 ${
                    index === 2 ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                      <Icon size={24} />
                    </div>
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-600 text-[11px] font-bold uppercase">
                      <MapPin size={12} /> {job.location}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-gray-900 mb-4">
                    {job.title}
                  </h3>

                  <p className="text-gray-600 mb-6 text-sm font-medium">
                    {job.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">
                      Responsibilities
                    </h4>
                    <ul className="space-y-3">
                      {job.responsibilities.map((item, i) => {
                        const style =
                          responsibilityIcons[i % responsibilityIcons.length];
                        return (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-gray-700 text-sm font-semibold"
                          >
                            <div className={`${style.bg} p-1.5 rounded-lg`}>
                              <style.icon
                                size={14}
                                className={style.color}
                              />
                            </div>
                            {item}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">
                      Core Requirements
                    </h4>
                    <ul className="space-y-2 text-sm font-semibold text-slate-700">
                      {job.requirements.map((req, i) => (
                        <li key={i}>• {req}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}

          </div>

          {/* CTA */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mt-24"
          >
            <div className="rounded-[2.5rem] bg-slate-900 p-12 text-center text-white">
              <Award size={32} className="mx-auto mb-6" />
              <h3 className="text-3xl font-black mb-4">
                Didn’t find a suitable role?
              </h3>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold uppercase text-sm"
              >
                Reach Us <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  );
};

export default CareerSection;