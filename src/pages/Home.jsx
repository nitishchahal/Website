


// import Hero from "../components/Hero";
// import Stats from "../components/Stats";
// import Services from "../components/Services";
// import TechnologyIndex from "../components/TechnologyIndex";
// import TechnologiesSection from "../components/TechnologiesSection";
// import About from "../components/About";
// import ITSolutionsSection from "../components/ITSolutionsSection";
// import RecentProjectsSection from "../components/RecentProjects";
// import TestimonialSection from "../components/TestimonialSection";
// import LetsWorkTogetherBanner from "../components/LetsWorkTogetherBanner";
// import GlowingDivider from "../components/GlowingDivider";
// import ContactSection from "../components/ContactSection";
// import LogoSectiom from "../components/LogoSection";
// // import Footer from "../components/Footer";

// export default function Home() {
//   return (
//     <div className="font-sans">
//       <Hero />
//       <Stats />
//       <About/>
//      <Services/>
//      <TechnologyIndex/>
//      <TechnologiesSection/>
//      {/* <ITSolutionsSection/> */}
//      {/* <RecentProjectsSection/> */}
//      <TestimonialSection/>
     
//      <LogoSectiom/>
//      {/* <LetsWorkTogetherBanner/> */}
     
//      <ContactSection  />
     
//      {/* <Footer/> */}
//     </div>
//   );
// }


// import { Helmet } from "react-helmet-async";

// import Hero from "../components/Hero";
// import Stats from "../components/Stats";
// import Services from "../components/Services";
// import TechnologyIndex from "../components/TechnologyIndex";
// import TechnologiesSection from "../components/TechnologiesSection";
// import About from "../components/About";
// // import TestimonialSection from "../components/TestimonialSection";
// import ContactSection from "../components/ContactSection";
// import LogoSectiom from "../components/LogoSection";
// import SEO from "../components/SEO";
// import Projects from "../components/ProjectHome";

// export default function Home() {

//   const structuredData = {
//     "@context": "https://schema.org",
//     "@graph": [
//       {
//         "@type": "Organization",
//         "name": "Swap Infotech Pvt. Ltd.",
//         "url": "https://www.swapinfotech.com/",
//         "logo": "https://www.swapinfotech.com/logo.png"
//       }
//     ]
//   };

//   return (
//     <>
//       <SEO
//         title="Enterprise AI, Cloud & Software Development Company India Serving USA, UAE, Europe & Australia"
//         description="Swap Infotech is a global software development company delivering enterprise AI, cloud, DevOps and SaaS solutions worldwide."
//       />


//       <div className="font-sans">
//         <Hero />
//         <Stats />
//         <About />
//         <Services />
//         <Projects />
//         <TechnologyIndex />
//         <TechnologiesSection />
//         {/* <TestimonialSection /> */}
//         <LogoSectiom />
//         <ContactSection />
//       </div>
//     </>
//   );
// }


// Speed

import React from "react";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Services from "../components/Services";
import TechnologyIndex from "../components/TechnologyIndex";
import TechnologiesSection from "../components/TechnologiesSection";
import About from "../components/About";
import ContactSection from "../components/ContactSection";
import LogoSectiom from "../components/LogoSection";
import SEO from "../components/SEO";
import Projects from "../components/ProjectHome";
import {
  professionalServiceSchema,
  webPageSchema,
  webSiteSchema,
} from "../utils/jsonLd";

export default function Home() {
  return (
    <>
      <SEO
        title="Enterprise AI, Cloud & Software Development"
        description="Swap Infotech is a global software development company delivering enterprise AI, cloud, DevOps and SaaS solutions worldwide."
        jsonLd={[
          webSiteSchema(),
          professionalServiceSchema(),
          webPageSchema({
            name: "Enterprise AI, Cloud & Software Development",
            description:
              "Swap Infotech is a global software development company delivering enterprise AI, cloud, DevOps and SaaS solutions worldwide.",
            url: "/",
          }),
        ]}
      />

      {/* ⚡ CLS & LCP OPTIMIZATION CONTAINMENT WRAPPER */}
      <div className="font-sans w-full min-h-screen content-visibility-auto">
        
        {/* Hero element always renders instantly as a top-priority component */}
        <Hero />
        
        {/* ⚡ Structural minimum-height reservation anchors prevent blocks 
            from collapsing while their images, charts, cards, or scripts load.
        */}
        <div className="min-h-[140px] sm:min-h-[180px] bg-slate-50/50"><Stats /></div>
        <div className="min-h-[500px]"><About /></div>
        <div className="min-h-[600px]"><Services /></div>
        <div className="min-h-[550px]"><Projects /></div>
        
        {/* ⚡ WebGL Canvas performance isolation zones for 3D components */}
        <div className="min-h-[500px] relative z-10"><TechnologyIndex /></div>
        <div className="min-h-[450px] relative z-10"><TechnologiesSection /></div>
        
        <div className="min-h-[120px]"><LogoSectiom /></div>
        <div className="min-h-[600px]"><ContactSection /></div>
      </div>
    </>
  );
}