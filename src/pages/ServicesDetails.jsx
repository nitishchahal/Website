import { useParams } from "react-router-dom";
import { servicesData } from "../components/ServicesData";
import ServiceDetailView from "../components/ServiceDetailView";
import NotFound from "./NotFound";

const ServicesDetails = () => {
  const { slug } = useParams();
  const service = servicesData[slug];

  if (!service) return <NotFound />;

  return <ServiceDetailView data={service} />;
};

export default ServicesDetails;
