import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ---------------- LOGO IMPORTS ---------------- */

import androidIcon from "../Assets/Logos/android-icon.png";
import angularIcon from "../Assets/Logos/angular.png";
import awsIcon from "../Assets/Logos/aws-icon.png";
import azureIcon from "../Assets/Logos/azure.png";
import backboneIcon from "../Assets/Logos/backbone-js-icon.png";
import csharpIcon from "../Assets/Logos/c.png";
import cssIcon from "../Assets/Logos/css.png";
import flutterIcon from "../Assets/Logos/flutter.png";
import graphqlIcon from "../Assets/Logos/graphql.png";
import htmlIcon from "../Assets/Logos/html.png";
import ionicIcon from "../Assets/Logos/ionic.png";
import jqueryIcon from "../Assets/Logos/jquery-icon.png";
import magentoIcon from "../Assets/Logos/magento.png";
import mysqlIcon from "../Assets/Logos/mysql.png";
import nodeIcon from "../Assets/Logos/node-js.png";
import officeIcon from "../Assets/Logos/office-365-icon.png";
import phpIcon from "../Assets/Logos/php.png";
import powerbiIcon from "../Assets/Logos/power-bi.png";
import reactIcon from "../Assets/Logos/react-js.png";
import sharepointIcon from "../Assets/Logos/sharepoint.png";
import sqlserverIcon from "../Assets/Logos/sql-server.png";
import wordpressIcon from "../Assets/Logos/wordpress.png";

/* ✅ CLS PREVENTION: Tech data with explicit dimensions (40x40px baseline) & loading strategy */
const techIcons = [
  { id: 1, name: "React", x: 25, y: 25, img: reactIcon, width: 40, height: 40 },
  { id: 2, name: "Node JS", x: 35, y: 15, img: nodeIcon, width: 40, height: 40 },
  { id: 3, name: "MySQL", x: 45, y: 28, img: mysqlIcon, width: 40, height: 40 },
  { id: 4, name: "WordPress", x: 55, y: 20, img: wordpressIcon, width: 40, height: 40 },
  { id: 5, name: "Angular", x: 65, y: 30, img: angularIcon, width: 40, height: 40 },
  { id: 6, name: "Android", x: 20, y: 45, img: androidIcon, width: 40, height: 40 },
  { id: 7, name: "AWS", x: 40, y: 45, img: awsIcon, width: 40, height: 40 },
  { id: 8, name: "Azure", x: 60, y: 48, img: azureIcon, width: 40, height: 40 },
  { id: 9, name: "PHP", x: 80, y: 42, img: phpIcon, width: 40, height: 40 },
  { id: 10, name: "Power BI", x: 30, y: 65, img: powerbiIcon, width: 40, height: 40 },
  { id: 11, name: "HTML", x: 50, y: 68, img: htmlIcon, width: 40, height: 40 },
  { id: 12, name: "CSS", x: 70, y: 62, img: cssIcon, width: 40, height: 40 },
  { id: 13, name: "jQuery", x: 15, y: 75, img: jqueryIcon, width: 40, height: 40 },
  { id: 14, name: "Magento", x: 42, y: 85, img: magentoIcon, width: 40, height: 40 },
  { id: 15, name: "GraphQL", x: 62, y: 82, img: graphqlIcon, width: 40, height: 40 },
  { id: 16, name: "Flutter", x: 82, y: 70, img: flutterIcon, width: 40, height: 40 },
  { id: 17, name: "Ionic", x: 88, y: 25, img: ionicIcon, width: 40, height: 40 },
  { id: 18, name: "SharePoint", x: 10, y: 15, img: sharepointIcon, width: 40, height: 40 },
  { id: 19, name: "SQL Server", x: 90, y: 55, img: sqlserverIcon, width: 40, height: 40 },
  { id: 20, name: "Office 365", x: 75, y: 10, img: officeIcon, width: 40, height: 40 },
  { id: 21, name: "Backbone", x: 5, y: 50, img: backboneIcon, width: 40, height: 40 },
  { id: 22, name: "C#", x: 50, y: 5, img: csharpIcon, width: 40, height: 40 },
].map(icon => ({ ...icon, active: true }));

/* ---------------- MAIN COMPONENT ---------------- */

const TechnologiesSection = () => {

  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState(null);

  /* AUTO ANIMATION WITH HOVER PAUSE */
  useEffect(() => {

    if (hoveredId !== null) return;

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % techIcons.length);
    }, 2500);

    return () => clearInterval(interval);

  }, [hoveredId]);

  /* HOVER PRIORITY OVER AUTO */
  const activeTechId =
    hoveredId !== null
      ? hoveredId
      : techIcons[currentIndex].id;

  return (
    <section className="relative w-full bg-indigoBg px-6 lg:px-20 py-24 overflow-hidden min-h-[750px]">

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 
      -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 pointer-events-none 
      bg-[radial-gradient(circle_at_center,var(--tw-color-indigoPrimary)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center relative z-10">

        {/* LEFT CONTENT — SEMANTIC SEO HEADING STRUCTURE */}
        <div className="w-full lg:w-5/12 pointer-events-none">

          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-indigoPrimary rotate-45" aria-hidden="true" />
            <span className="text-indigoPrimary text-xs font-black uppercase tracking-widest">
              Expertise
            </span>
          </div>

          <h2 className="text-textPrimary text-5xl lg:text-7xl font-black mb-6 leading-none">
            Tech We <br />
            <span className="text-indigoPrimary">Excel</span> In
          </h2>

          <p className="text-gray-400 text-lg border-l-2 border-indigoPrimary pl-4 max-w-xs italic">
            Architecting performance through a master-level tech ecosystem.
          </p>

        </div>

        {/* RIGHT AREA */}
        <div className="w-full lg:w-7/12 relative h-[550px] mt-12 lg:mt-0">

          {techIcons.map((icon, index) => (
            <OverlapIcon
              key={icon.id}
              icon={icon}
              index={index}
              isActive={activeTechId === icon.id}
              setHoveredId={setHoveredId}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

/* ---------------- ICON COMPONENT ---------------- */

const OverlapIcon = ({
  icon,
  index,
  isActive,
  setHoveredId
}) => {

  const isFocused = isActive;

  return (
    <motion.div

      onMouseEnter={() => setHoveredId(icon.id)}
      onMouseLeave={() => setHoveredId(null)}

      initial={{ opacity: 0, scale: 0.5 }}

      animate={{
        opacity: 1,
        scale: isFocused ? 1.3 : 1,
        x: "-50%",
        y: "-50%",
        left: `${icon.x}%`,
        top: `${icon.y}%`,
        zIndex: isFocused ? 100 : index,
      }}

      transition={{
        type: "spring",
        stiffness: 200,
        damping: 18,
      }}

      className="absolute cursor-pointer"
    >

      {/* Glow Aura */}
      <AnimatePresence>
        {isFocused && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1.5 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-indigoPrimary/20 blur-2xl rounded-full"
          />
        )}
      </AnimatePresence>

      {/* Icon Container */}
      <motion.div

        animate={{
          y: isFocused ? 0 : [0, -12, 0],
        }}

        transition={{
          y: {
            duration: 3 + (index % 3),
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.1,
          }
        }}

        className={`
          relative p-4 rounded-2xl backdrop-blur-xl border transition-all duration-500
          ${isFocused
            ? "bg-white/20 border-indigoPrimary shadow-[0_0_30px_rgba(99,102,241,0.4)]"
            : "bg-white/5 border-white/10 shadow-lg"}
        `}
        style={{ willChange: isFocused ? "transform" : "auto" }}
      >

        {/* ✅ CLS PREVENTION: Explicit dimensions + async loading */}
        <img
          src={icon.img}
          alt={icon.name}
          width={icon.width}
          height={icon.height}
          loading="lazy"
          decoding="async"
          className={`
            w-10 h-10 object-contain transition-all duration-500
            ${isFocused
              ? "grayscale-0 brightness-110"
              : "grayscale opacity-40"}
          `}
          aria-hidden="true"
        />

        {/* Name Tooltip — SEO-safe semantic label */}
        <AnimatePresence>
          {isFocused && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute -bottom-10 left-1/2 -translate-x-1/2 
              bg-indigoPrimary text-white text-[10px] px-2.5 py-1 rounded-full 
              font-bold uppercase whitespace-nowrap shadow-xl"
              aria-label={`Technology: ${icon.name}`}
              role="tooltip"
            >
              {icon.name}
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>

    </motion.div>
  );
};

export default TechnologiesSection;
