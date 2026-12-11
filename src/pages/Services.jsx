import { Outlet, useParams, useLocation } from "react-router-dom";
import SEO from "../components/SEO";



import ServicesSidebar from "../components/ServicesSidebar";
import PageHero from "../components/PageHero";
import heroBg from "../Assets/Images/hero1.png";
import { servicesData } from "../components/ServicesData";

const Services = () => {
  const { slug } = useParams();
  const location = useLocation();

  const currentService = slug ? servicesData[slug] : null;

  return (
    <>
      <SEO
        title="All Services"
        description="Browse all enterprise software, AI, cloud, and digital services offered by Swap Infotech."
        robots="noindex, follow"
        canonical={`https://www.swapinfotech.com${location.pathname}`}
      />

      <PageHero
        bgImage={heroBg}
        breadcrumb={
          currentService
            ? `HOME / SERVICES `
            : "HOME / SERVICES"
        }
        title={
          currentService
            ? currentService.title
            : "Our Services"
        }
      />

      {/* CHANGES: 
          1. Changed 'flex' to 'flex-col lg:flex-row' (Stack on mobile, side-by-side on large screens).
          2. Added 'gap-10 lg:gap-12' for better spacing on small screens.
          3. py-20 changed to py-12 lg:py-20 for mobile comfort.
      */}
      <section className="max-w-7xl mx-auto px-5 py-12 lg:py-20">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-start">
          
          {/* Note: You'll likely want to make the ServicesSidebar itself 
              responsive (like a horizontal list or a full-width block).
          */}
          <div className="w-full lg:w-auto">
            <ServicesSidebar />
          </div>

          <div className="flex-1 w-full">
            <Outlet />
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;