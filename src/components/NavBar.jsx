import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Search,
  Menu,
  X,
  ChevronDown,
  Calendar,
  Briefcase,
  DollarSign,
  Users,
  MessageSquare,
  HelpCircle,
  Youtube
} from "lucide-react";

// Logos
import logoWhite from "/Final_swap_logo.svg";
import logoBlack from "/Final_swap_logo-1.svg";

/* ───── DROPDOWN DATA ───── */
// const DROPDOWN = {
//   pages: [
//     // { label: "Appointment", to: "/appointment", icon: Calendar },
//     // { label: "Projects", to: "/projects", icon: Briefcase },
//     // { label: "Our Pricing", to: "/pricing", icon: DollarSign },
//     { label: "Our Team", to: "/team", icon: Users },
//     { label: "Testimonial", to: "/testimonial", icon: MessageSquare },
//     { label: "FAQ", to: "/faq", icon: HelpCircle },
//   ],
// };

/* ───── DESKTOP DROPDOWN ───── */
const Dropdown = ({ open, items }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="absolute left-0 top-full pt-4 w-[280px] z-50"
      >
        <div className="rounded-xl bg-white/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(15,23,42,0.10)] border border-[#E5E7EB] py-3 overflow-hidden">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={i}
                to={item.to}
                className={({ isActive }) =>
                  `group relative flex items-center gap-4 px-6 py-3 text-sm font-medium
                   ${isActive ? "bg-[#EEF2FF] text-[#2563EB]" : "text-slate-900 hover:bg-[#F8FAFC]"}`
                }
              >
                {Icon && <Icon size={18} className="text-blue-500" />}
                {item.label}
              </NavLink>
            );
          })}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

/* ───── MAIN NAVBAR ───── */
const Navbar = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobilePagesOpen, setMobilePagesOpen] = useState(false);
  const [openCart, setOpenCart] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // const heroPages = ["/","about"];
  // const isHeroPage = heroPages.includes(pathname);

  useEffect(() => {
    if (mobileMenuOpen || openCart || searchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen, openCart, searchOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setOpenCart(false);
    setMobilePagesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll(); // run once on page load
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);


  const isProjectDetailPage = pathname.startsWith("/projects/");
  const isServiceDetailPage =
    pathname.startsWith("/services/") && pathname !== "/services/all";
  const isHomePage = pathname === "/";
  const useDarkNav =
    isHomePage ||
    scrolled ||
    mobileMenuOpen ||
    isProjectDetailPage ||
    isServiceDetailPage;

  const navLinkClass = ({ isActive }) => `
    relative pb-1 transition-all duration-300 flex items-center gap-1
    after:content-[''] after:absolute after:left-0 after:-bottom-1
    after:h-[2px] after:w-full after:origin-left
    after:transition-transform after:duration-300
    after:bg-gradient-to-r after:from-blue-400 after:to-blue-600
    ${isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}
${useDarkNav ? (isActive ? "text-[#2563EB]" : "text-black hover:text-[#2563EB]")
      : (isActive ? "text-[#60A5FA]" : "text-white hover:text-[#60A5FA]")}
  `;

  const actionIconClass = `transition-colors duration-300 cursor-pointer ${useDarkNav ? "text-black hover:text-[#2563EB]" : "text-white hover:text-[#60A5FA]"
    }`;

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 font-sans ${
          scrolled || mobileMenuOpen || isServiceDetailPage || isProjectDetailPage
            ? "backdrop-blur-lg shadow-md bg-white/90"
            : ""
        }`}
      >
        {/* TOP BAR (Hidden on Mobile) */}
        {/* TOP BAR (Hidden on Mobile) */}
<div className={`hidden lg:flex px-16 py-2 text-[11px] justify-between items-center border-b ${useDarkNav ? "bg-white/90 border-black/10 text-black" : "border-white/10 text-white"
  }`}
>
  <div className="flex gap-6 flex-wrap">
    <span className="flex items-center gap-2">
      <Clock size={12} className="text-blue-500" />
      Mon - Fri : 10 am - 8 pm
    </span>

    {/* FIXED EMAIL LINK */}
    <a
      href="mailto:info@swapinfotech.com?subject=General Enquiry"
      className="flex items-center gap-2 group cursor-pointer"
    >
      <Mail size={12} className="text-blue-500" />
      <span className="group-hover:text-blue-500 transition-colors">
        info@swapinfotech.com
      </span>
    </a>

    <span className="flex items-center gap-2">
      <MapPin size={12} className="text-blue-500" />
      601, Atulya IT Park, Indore , Madhya Pradesh , India
    </span>
  </div>

  <div className="flex gap-5 items-center">
    {/* Facebook */}
    <a
      href="https://www.facebook.com/people/Swap-infotech/100066922226810/#"
      target="_blank"
      rel="noopener noreferrer"
      className={`group cursor-pointer transition-all duration-300 hover:scale-110 hover:text-blue-600 ${
        useDarkNav ? "text-gray-600" : "text-white"
      }`}
    >
      <svg 
        className="w-6 h-6 transition-transform duration-300" 
        fill="currentColor" 
        viewBox="0 0 24 24" 
        aria-hidden="true"
      >
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    </a>

    {/* Instagram */}
    <a
      href="https://www.instagram.com/swapinfotechpvtltd/"
      target="_blank"
      rel="noopener noreferrer"
      className={`group cursor-pointer transition-all duration-300 hover:scale-110 hover:text-pink-500 ${
        useDarkNav ? "text-gray-600" : "text-white"
      }`}
    >
      <svg 
        className="w-6 h-6 transition-transform duration-300" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        viewBox="0 0 24 24" 
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    </a>

    {/* LinkedIn */}
    <a
      href="https://www.linkedin.com/company/swapinfotechprivatelimited/"
      target="_blank"
      rel="noopener noreferrer"
      className={`group cursor-pointer transition-all duration-300 hover:scale-110 hover:text-blue-700 ${
        useDarkNav ? "text-gray-600" : "text-white"
      }`}
    >
      <svg 
        className="w-6 h-6 transition-transform duration-300" 
        fill="currentColor" 
        viewBox="0 0 24 24" 
        aria-hidden="true"
      >
        <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
      </svg>
    </a>

    {/* YouTube */}
    <a
      href="https://www.youtube.com/shorts/_taVXc316oA?si=ZVmF2gRa-3LThnRK"
      target="_blank"
      rel="noopener noreferrer"
      className={`group cursor-pointer transition-all duration-300 hover:scale-110 hover:text-red-600 ${
        useDarkNav ? "text-gray-600" : "text-white"
      }`}
    >
      <svg 
        className="w-6 h-6 transition-transform duration-300" 
        fill="currentColor" 
        viewBox="0 0 24 24" 
        aria-hidden="true"
      >
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93 .502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    </a>
  </div>
</div>


        {/* MAIN NAV */}
        <nav className="flex items-center justify-between px-12 md:px-14 py-2 font-bold">
          <NavLink to="/" className="z-50">
            {/* ✅ CLS PREVENTION: Logo dimensions + async decoding */}
            <img 
              src={useDarkNav ? logoBlack : logoWhite} 
              alt="Swap Infotech Logo"
              width="96"
              height="64"
              decoding="async"
              className="h-12 md:h-16 transition-all object-contain"
            />
          </NavLink>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-bold ml-auto">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/about-us" className={navLinkClass}>About Us</NavLink>
            <NavLink to="/projects" className={navLinkClass}>Projects</NavLink>
            <NavLink to="/services" className={navLinkClass}>Services</NavLink>
            <NavLink to="/careers" className={navLinkClass}>Careers</NavLink>
{/* <NavLink to="/case-studies" className={navLinkClass}>
  Case Studies
</NavLink> */}
            <NavLink
              to="/contact"
              className={`group hidden lg:flex px-6 py-3 text-[11px] font-bold uppercase items-center gap-2 rounded-md transition-all duration-300 ${scrolled
                  ? "bg-blue-600 text-white"
                  : "bg-gradient-to-r from-[#6b31ef] to-[#3a7af5] text-white"
                }`}
            >
              <span>Get Started</span>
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
            </NavLink>

            {/* <div className="relative h-full flex items-center" onMouseEnter={() => setOpenDropdown(true)} onMouseLeave={() => setOpenDropdown(false)}>
              <button
  type="button"
  onClick={() => setOpenDropdown((prev) => !prev)}
  className={navLinkClass({ isActive: false })}
>
  Explore{" "}
  <ChevronDown
    size={14}
    className={`transition-transform ${
      openDropdown ? "rotate-180" : ""
    }`}
  />
</button>

              <Dropdown open={openDropdown} items={DROPDOWN.pages} />
            </div> */}
            {/* <NavLink to="/career" className={navLinkClass}>Career</NavLink> */}
            {/* <NavLink to="/blog" className={navLinkClass}>Blog</NavLink> */}
            {/* <NavLink to="/contact" className={navLinkClass}>Contact</NavLink> */}
          </div>

          {/* ICONS & ACTION BUTTON */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* SEARCH */}





            {/* ORIGINAL GET STARTED BUTTON (Desktop Only) */}



            {/* MOBILE TOGGLE */}
            <button className={`lg:hidden z-50 ${actionIconClass}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-white z-[40] flex flex-col pt-28 px-8 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-6 text-xl font-bold text-slate-900">
            <NavLink to="/" onClick={() => setMobileMenuOpen(false)}>
  Home
</NavLink>

<NavLink to="/about-us" onClick={() => setMobileMenuOpen(false)}>
  About Us
</NavLink>

<NavLink to="/projects" onClick={() => setMobileMenuOpen(false)}>
  Projects
</NavLink>

{/* <NavLink to="/case-studies" onClick={() => setMobileMenuOpen(false)}>
  Case Studies
</NavLink> */}

<NavLink to="/services" onClick={() => setMobileMenuOpen(false)}>
  Services
</NavLink>
              {/* <div>
                <button onClick={() => setMobilePagesOpen(!mobilePagesOpen)} className="flex items-center justify-between w-full">
                  Explore <ChevronDown size={20} className={mobilePagesOpen ? "rotate-180" : ""} />
                </button>
                <AnimatePresence>
                  {mobilePagesOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden flex flex-col pl-4 mt-4 gap-4 border-l-2 border-blue-500">
                      {DROPDOWN.pages.map((item, i) => (
                        <NavLink key={i} to={item.to} className="text-lg font-medium text-slate-600" onClick={() => setMobileMenuOpen(false)}>
                          {item.label}
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div> */}

              <NavLink to="/careers" onClick={() => setMobileMenuOpen(false)}>Careers</NavLink>
              {/* <NavLink to="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</NavLink>
              <NavLink to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</NavLink> */}
            </div>

            {/* ORIGINAL GET STARTED BUTTON (Restored for Mobile) */}
            <div className="mt-12 mb-10">
              <NavLink
                to="/contact"
                className="group w-full flex px-6 py-4 text-[13px] font-black uppercase items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#6b31ef] to-[#3a7af5] text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Get Started</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4 -rotate-45"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


    </>
  );
};

export default Navbar;