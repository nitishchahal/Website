import React from "react";

/* ================= IMPORT ALL LOGOS ================= */

import AirForce from "../Assets/Logos/all logos/Air_force_logo.svg";
import AllAmericanFood from "../Assets/Logos/all logos/All american food.svg";
import BharatFarms from "../Assets/Logos/all logos/Bharat_Farms_Logo.svg";
import CBREBlack from "../Assets/Logos/all logos/CBRE_Logo_Black.svg";
import Dropworks from "../Assets/Logos/all logos/Dropworks_Dropto_Logo.svg";
import EarlEnterprise from "../Assets/Logos/all logos/earlenterprice_logo.svg";
import KFC from "../Assets/Logos/all logos/Frame 6.svg";
import Glabol from "../Assets/Logos/all logos/Global logo original.svg";
import MarraForni from "../Assets/Logos/all logos/Marra_Forni_Original.svg";
import PizzaHut from "../Assets/Logos/all logos/pizza_hut_logo-01 1.svg";
import RESA from "../Assets/Logos/all logos/RESA_Logo_Black.svg";
import StudioRG from "../Assets/Logos/all logos/Studio_RG_Logo_Original.svg";
import StudioTPC from "../Assets/Logos/all logos/Studio_TPC_logo.svg";
import TacoBell from "../Assets/Logos/all logos/Tacobell_Logo_Original.svg";
import HabitBurger from "../Assets/Logos/all logos/the habit burger grill.svg";
import WhoHasWeed from "../Assets/Logos/all logos/Who has Weed_logo.svg";
import Wonder from "../Assets/Logos/all logos/Wonder_Logo_original.svg";

/* ================= LOGO ARRAY ================= */

const logos = [
  AirForce,
  AllAmericanFood,
  BharatFarms,
  CBREBlack,
  Dropworks,
  EarlEnterprise,
  KFC,
  Glabol,
  MarraForni,
  PizzaHut,
  RESA,
  StudioRG,
  StudioTPC,
  TacoBell,
  HabitBurger,
  WhoHasWeed,
  Wonder,
];

/* ================= SEPARATOR COMPONENT ================= */

const Separator = () => (
  <div className="relative w-full py-5 sm:py-6">

    {/* Glow Layer */}
    <div className="absolute inset-0 flex items-center pointer-events-none">
      <div className="w-full h-[10px] sm:h-[8px] bg-indigo-500/40 blur-2xl sm:blur-3xl opacity-70" />
    </div>

    {/* Main Line */}
    <div className="
      relative
      w-full
      h-[3px] sm:h-[2px]
      bg-indigo-500
      sm:bg-gradient-to-r
      sm:from-transparent
      sm:via-indigo-500
      sm:to-transparent
      rounded-full
    " />

  </div>
);


/* ================= COMPONENT ================= */

const LogoMarquee = () => {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-indigo-400" />
          <p className="text-xs font-semibold text-indigo-600 tracking-[0.35em] uppercase text-center">
            Trusted by Industry Leaders
          </p>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-indigo-400" />
        </div>

        {/* Top Separator */}
        <Separator />

        {/* Marquee */}
        <div className="my-12 relative overflow-hidden w-full group">

          {/* Fade Edges */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-16 md:w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-16 md:w-24 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="marquee-track flex w-max items-center gap-16 md:gap-24 group-hover:[animation-play-state:paused]">

            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className="flex items-center group/item">
                {/* ✅ CONSISTENCY: Logo marquee with async loading */}
                <img
                  src={logo}
                  alt="brand logo"
                  width="64"
                  height="32"
                  decoding="async"
                  loading="lazy"
                  className="
                    h-8 md:h-10 w-auto object-contain
                    transition-all duration-300 ease-in-out
                    opacity-100
                    group-hover:opacity-40
                    group-hover:grayscale
                    hover:!opacity-100
                    hover:!grayscale-0
                  "
                />
              </div>
            ))}

          </div>
        </div>

        {/* Bottom Separator */}
        <Separator />

      </div>
    </div>
  );
};

export default LogoMarquee;
