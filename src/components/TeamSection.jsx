import React from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";
import { teamData } from "./TeamData";

const TeamSection = () => {
  const previewTeam = teamData.slice(0, 4); // ✅ only 4

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* HEADER */}
        <div className="text-center mb-16">
         <div className="flex items-center justify-center gap-2 mb-3">
  <div className="w-2 h-2 bg-indigo-500 rounded-sm rotate-45" />
  <p className="text-xs font-black tracking-[0.25em] text-indigo-500 uppercase">
    Meet Our Team
  </p>
</div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
            Meet our team of <br className="hidden sm:block" /> experts
          </h2>
        </div>

        {/* TEAM GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {previewTeam.map((member, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 200 , damping: 10}}
              className="text-center"
            >
              {/* IMAGE */}
              <div className="relative rounded-3xl overflow-hidden mb-6 group">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-[340px] object-cover"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* SOCIALS */}
                <div className="absolute bottom-0 left-0 right-0 pb-5 flex justify-center gap-4 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  {[
                    { Icon: Facebook, link: member.socials.facebook },
                    { Icon: Twitter, link: member.socials.twitter },
                    { Icon: Linkedin, link: member.socials.linkedin },
                    { Icon: Instagram, link: member.socials.instagram },
                  ].map(({ Icon, link }, idx) => (
                    <motion.a
                      key={idx}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.15 }}
                      className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-indigo-600 hover:bg-indigo-600 hover:text-white transition-colors"
                    >
                      <Icon size={18} />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* NAME */}
              <h3 className="text-lg font-bold text-slate-900">
                {member.name}
              </h3>

              {/* ROLE */}
              <p className="text-gray-500 mt-1 text-sm">
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
