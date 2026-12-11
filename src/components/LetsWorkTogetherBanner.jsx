import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { blogData } from "../components/blogdata";

/* ---------- Motion Variants ---------- */
const sectionFade = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardFade = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const LatestNewsSection = () => {
  const posts = blogData.slice(0, 3);

  return (
    <>
      <div className="w-full h-px bg-gradient-to-r from-transparent via-borderMuted to-transparent" />

      <motion.section
        variants={sectionFade}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="w-full bg-surface py-16 sm:py-20 lg:py-24 font-sans overflow-x-hidden"
      >
        <div className="max-w-7xl mx-auto px-4">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-12 sm:mb-16"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-2 h-2 bg-brand rounded-sm rotate-45" />
              <span className="text-brand text-xs font-black uppercase tracking-[0.2em]">
                From Our Blog
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink">
              Latest News and Insights
            </h2>
          </motion.div>

          {/* Blog Grid */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {posts.map((post) => (
              <motion.div
                key={post.id}
                variants={cardFade}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group"
              >
                <Link to={`/blog/${post.slug}`} className="block">

                  {/* Image */}
                  <div className="rounded-[2rem] overflow-hidden mb-5 h-[220px] sm:h-[240px] md:h-[260px] shadow-soft">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center text-[10px] font-bold text-textSoft uppercase tracking-widest mb-3">

                    {/* Date */}
                    <div className="flex items-center gap-1 group-hover:text-bluePrimary">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                        <path d="M12.75 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                        <path
                          fillRule="evenodd"
                          d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{post.date}</span>
                    </div>

                    {/* Dot */}
                    <span className="mx-3 inline-block w-1.5 h-1.5 rounded-full bg-accentRose" />

                    {/* Author */}
                    <div className="flex items-center gap-1 group-hover:text-bluePrimary">
                      <span>BY {post.author}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-ink leading-tight mb-5 hover:text-bluePrimary transition-colors">
                    {post.shortTitle || post.title}
                  </h3>

                  {/* Read More */}
                  <div className="flex items-center gap-1 text-[11px] font-bold text-textMuted uppercase tracking-widest group-hover:text-bluePrimary transition-colors">
                    <span>READ MORE</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-3 h-3 -rotate-45 group-hover:rotate-0 transition-transform duration-300"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>

                </Link>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </motion.section>
    </>
  );
};

export default LatestNewsSection;
