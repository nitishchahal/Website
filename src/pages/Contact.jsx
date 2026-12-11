import ContactCard from "../components/ContactCard";
import PageHero from "../components/PageHero";
import bg from "../Assets/Images/ContactHero.webp";
import ContactSection from "../components/ContactSection";
import MapSection from "../components/MapSection";
import SEO from "../components/SEO";
import { breadcrumbList, webPageSchema } from "../utils/jsonLd";

const Contact = () => {
  return (
    <>
     <SEO
          title="Contact Swap Infotech | Software & AI Development Company"
          description="Contact Swap Infotech for enterprise software development, AI solutions, SaaS platforms, and cloud services. Get in touch with our experts today."
          jsonLd={[
            webPageSchema({
              name: "Contact Swap Infotech",
              description:
                "Contact Swap Infotech for enterprise software development, AI solutions, SaaS platforms, and cloud services.",
              url: "/contact",
            }),
            breadcrumbList([
              { name: "Home", url: "/" },
              { name: "Contact", url: "/contact" },
            ]),
          ]}
        />

      <div>
        <PageHero 
        bgImage={bg} 
        breadcrumb="HOME / CONTACT" 
        title="Get in Touch" 
      />  

      <ContactSection/>
      <MapSection/>
      </div>
    </>
  );
};

export default Contact;
