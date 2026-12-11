import ServicesList from "./ServicesList";
import ContactCard from "./ContactCard";

const ServicesSidebar = () => {
  return (
    /* 1. Changed w-[320px] to w-full lg:w-[320px]
       2. Added 'sticky top-24' for desktop so it follows the user while scrolling
    */
    <div className="w-full lg:w-[320px] flex flex-col gap-8 lg:sticky lg:top-24">
      <ServicesList />
      <ContactCard />
    </div>
  );
};

export default ServicesSidebar;