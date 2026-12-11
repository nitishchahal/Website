import React, { useState } from "react";
import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { teamData } from "./TeamData";
import PageHero from "./PageHero";

const TeamSectionFull = () => {
  const perPage = 8;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(teamData.length / perPage);

  const currentTeam = teamData.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  return (
    <>
      <PageHero title="Our Team" />
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* HEADER */}
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-widest text-indigo-500 uppercase mb-3">
            Our Team
          </p>
          <h2 className="text-4xl font-extrabold text-slate-900">
            All Team Members
          </h2>
        </div>

        {/* TEAM GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {currentTeam.map((member, i) => (
            <motion.div key={i} whileHover={{ y: -10 }} className="text-center">
              <div className="relative rounded-3xl overflow-hidden mb-6 group">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-[340px] object-cover"
                />

                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition" />

                <div className="absolute bottom-0 left-0 right-0 pb-5 flex justify-center gap-4 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition">
                  {[
                    { Icon: Facebook, link: member.socials.facebook },
                    { Icon: Twitter, link: member.socials.twitter },
                    { Icon: Linkedin, link: member.socials.linkedin },
                    { Icon: Instagram, link: member.socials.instagram },
                  ].map(({ Icon, link }, idx) => (
                    <a
                      key={idx}
                      href={link}
                      target="_blank"
                      rel="noreferrer"
                      className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-indigo-600 hover:bg-indigo-600 hover:text-white transition"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                {member.name}
              </h3>
              <p className="text-gray-500 mt-1 text-sm">
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="flex justify-center items-center gap-3 mt-16">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`w-11 h-11 rounded-full border font-semibold transition
                ${
                  currentPage === i + 1
                    ? "bg-gradient-to-r from-indigo-500 to-blue-600 text-white"
                    : "bg-white text-gray-700 hover:bg-indigo-100"
                }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() =>
              setCurrentPage((p) => Math.min(p + 1, totalPages))
            }
            className="px-6 py-2 rounded-full bg-gray-900 text-white hover:bg-gradient-to-r hover:from-indigo-500 hover:to-blue-600 transition"
          >
            Next →
          </button>
        </div>

      </div>
    </section>
    </>
  );
};

export default TeamSectionFull;
