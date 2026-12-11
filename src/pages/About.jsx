import React from "react";
import { Link } from "react-router-dom";

import PageHero from "../components/PageHero";
import AboutSection from "../components/AboutSection";
import AboutSection2 from "../components/AboutSection2";
import Status from "../components/Status";
import TestimonialsParallax from "../components/TestimonialsParallax";
import TeamSection from "../components/TeamSection";
import SEO from "../components/SEO";
import { breadcrumbList, webPageSchema } from "../utils/jsonLd";
import ContactSection from "../components/ContactSection";
import bg from "../Assets/Images/New1.webp";
import GlowingDivider from "../components/GlowingDivider";

const About = () => {
  return (
    <>

     <SEO
        title="About Swap Infotech"
        description="Learn about Swap Infotech, a global enterprise software, AI, and cloud solutions company serving clients in USA, UAE, Europe and Australia."
        jsonLd={[
          webPageSchema({
            name: "About Swap Infotech",
            description:
              "Learn about Swap Infotech, a global enterprise software, AI, and cloud solutions company serving clients in USA, UAE, Europe and Australia.",
            url: "/about-us",
          }),
          breadcrumbList([
            { name: "Home", url: "/" },
            { name: "About Us", url: "/about-us" },
          ]),
        ]}
      />
    <div>

  <PageHero
        bgImage={bg}
        breadcrumb="HOME / ABOUT"
        title="About Us"
      />

      <AboutSection />
      <AboutSection2 />
      <Status />
      {/* <TestimonialsParallax /> */}
      {/* <TeamSection /> */}
      <ContactSection />
<GlowingDivider/>
    </div>
    </>
  );
};

export default About;
