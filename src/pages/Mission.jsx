import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import bg from "../Assets/Images/hero1.png";
import imgVideoCover from "../Assets/Images/image_1.png";
import WorkingProcess from "../components/WorkingProcess";
import TechnologyIndex from "../components/TechnologyIndex";
import TeamSection from "../components/TeamSection";
import TestimonialSection from "../components/TestimonialSection";
import PageHero from "../components/PageHero";

export const Mission = () => {
  const [openVideo, setOpenVideo] = useState(false);

  return (
    <div>
      <PageHero
        bgImage={bg}
        breadcrumb="HOME / MISSION"
        title="OUR MISSION"
      />

      {/* ================= VIDEO SECTION ================= */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="relative z-20 mt-12 sm:mt-20 px-4"
      >
        <div className="max-w-6xl mx-auto relative group scale-[0.8]">
          <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-32 h-52 bg-gradient-to-br from-blue-600 to-purple-600 opacity-60 blur-2xl -z-10 hidden sm:block" />
          <div className="absolute -right-10 top-1/2 -translate-y-1/2 w-32 h-52 bg-gradient-to-tl from-blue-600 to-purple-600 opacity-60 blur-2xl -z-10 hidden sm:block" />

          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={imgVideoCover}
              alt="Video"
              className="w-full h-[260px] sm:h-[380px] md:h-[500px] object-cover"
            />

            {/* PLAY BUTTON */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                onClick={() => setOpenVideo(true)}
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                whileHover={{ scale: 1.15 }}
                className="relative w-16 h-16 sm:w-20 sm:h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.6)]"
              >
                {/* Ping ring */}
                <span className="absolute inset-0 rounded-full bg-blue-600 animate-ping opacity-25" />

                <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6 ml-1 relative z-10">
                  <path d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" />
                </svg>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ================= VIDEO MODAL ================= */}
      <AnimatePresence>
        {openVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-[999] flex items-center justify-center px-4"
            onClick={() => setOpenVideo(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-4xl aspect-video bg-black rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={() => setOpenVideo(false)}
                className="absolute top-3 right-3 text-white text-xl z-10"
              >
                ✕
              </button>

              {/* Responsive YouTube */}
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/IDEW8FmQVc0?autoplay=1"
                title="Mission Video"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <WorkingProcess />
      <TechnologyIndex />
      <TeamSection />
      <TestimonialSection />
    </div>
  );
};
