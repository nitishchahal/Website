import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Images
import imgFooterBg from "../Assets/Images/footer_image.png";
import imgLogo from "/Final_swap_logo.svg";
import GlowingDivider from "./GlowingDivider";

/* ---------- Motion Variants ---------- */

const fadeUp = {
  hidden: { opacity: 0, y: 15 }, // Subtle y displacement creates clean momentum
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08, // Slightly faster pacing yields a sharper appearance
      delayChildren: 0.1,
    },
  },
};

/* ---------- Main Footer ---------- */

const Footer = () => {
  return (
    <>
      {/* <GlowingDivider /> */}

      {/* FIXED: Converted root wrapper to native semantic footer with fixed height anchors 
        to ensure zero Cumulative Layout Shift (CLS).
      */}
      <footer
        className="relative w-full text-white font-sans overflow-hidden bg-[#050512] min-h-[620px] md:min-h-[520px] lg:min-h-[420px]"
        aria-labelledby="footer-heading"
      >
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src={imgFooterBg}
            alt="Footer Background"
            width="1920"
            height="600"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#0e0e24]/95 via-[#0a0a29]/90 to-[#050512]" />
        </div>

        {/* Content Container */}
        {/* ANIMATION SHIFT FIXED: Attached structural trigger safely down onto the padding container 
          so that inner elements animate gracefully without affecting root component layout boundaries.
        */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 md:px-8 pt-16 sm:pt-20 pb-10"
        >

          {/* ================= MAIN GRID ================= */}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12 items-start">

            {/* BRANDING LEFT */}
            <motion.div
              variants={fadeUp}
              className="lg:col-span-4 text-center sm:text-left lg:border-r lg:border-white/10 lg:pr-8"
            >
              {/* ✅ SEMANTIC: Add aria-label + improve link semantics */}
              <Link 
                to="/" 
                className="inline-block cursor-pointer"
                aria-label="Return to Swap Infotech homepage"
              >
                <img
                  src={imgLogo}
                  alt="Swap Infotech Logo"
                  width="200"
                  height="96"
                  loading="lazy"
                  decoding="async"
                  className="h-24 mx-auto sm:mx-0 mb-6 object-contain"
                />
              </Link>

              <p className="text-blue-100/70 text-sm leading-relaxed">
                <span className="font-bold">SWAP INFOTECH</span> is an{" "}
                <span className="text-blue-400 font-semibold tracking-wide">
                  Indigenous IT Software and Solutions Provider
                </span>{" "}
                serving global clients. We enable business efficiency through
                flexible practices and cutting-edge tech.
              </p>
            </motion.div>

            {/* GLOBAL OFFICES RIGHT */}
            <motion.div
              variants={fadeUp}
              className="lg:col-span-8"
            >
              {/* ✅ SEMANTIC: Improve heading hierarchy (use <h3> for consistency) */}
              <h3 id="footer-heading" className="font-bold text-lg mb-6 text-white text-center sm:text-left uppercase tracking-wider">
                Our Global Offices
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6">

                <AddressItem
                  city="Indore (HQ)"
                  country="India"
                  color="text-blue-500"
                  address="601, Atulya IT Park, Indore, MP 452014"
                />

                <AddressItem
                  city="Utrecht"
                  country="Netherlands"
                  color="text-indigo-400"
                  address="Musicallaan 455, 3543 ED Utrecht"
                />

                <AddressItem
                  city="Florida"
                  country="USA"
                  color="text-purple-400"
                  address="1400 ENCORE PL APT 307, Lake Mary, FL 32746"
                />

                <AddressItem
                  city="London"
                  country="United Kingdom"
                  color="text-sky-400"
                  address="SincKot House, 211 Station Rd, Harrow"
                />

                <AddressItem
                  city="Dublin"
                  country="Ireland"
                  color="text-teal-400"
                  address="70 Gardiner Street Lower, Mountjoy, D01"
                />

              </div>
            </motion.div>

          </div>

        </motion.div>

      </footer>
    </>
  );
};


/* ---------- Address Item — SEMANTIC HTML + ACCESSIBILITY ---------- */
const AddressItem = ({ city, country, address, color }) => (
  <motion.div
    variants={fadeUp}
    className="flex flex-col gap-1 text-center sm:text-left group"
    role="region"
    aria-label={`${city}, ${country}`}
  >
    {/* ✅ SEMANTIC: Use <span> with aria-label for country code (not heading) */}
    <span 
      className={`text-sm font-black tracking-widest ${color}`}
      aria-label={`Location: ${country}`}
    >
      {country}
    </span>

    {/* ✅ SEMANTIC: Use <h3> for office location (proper heading hierarchy) */}
    <h3 className="text-white font-bold text-lg group-hover:text-blue-400 transition-colors">
      {city}
    </h3>

    {/* ✅ SEMANTIC: Proper address structure with aria attributes */}
    <address className="text-white/60 text-sm leading-relaxed not-italic">
      {address}
    </address>
  </motion.div>
);

export default Footer;