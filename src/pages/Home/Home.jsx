import Hero from "./Sections/Hero";
import ServicesOptimized from "./Sections/ServicesOptimized";
import FeaturedProperties from "./Sections/FeaturedProperties"
import WhyUs from "./Sections/WhyUs";
import Neighborhoods from "./Sections/Neighborhoods";
import PrivateList from "./Sections/PrivateList";
import LifestyleBento from "./Sections/LifestyleBento";
import HumanSection from "./Sections/HumanSection";
import Footer from "./Sections/Footer";
import { useNavigate } from "react-router";
import usePageTitle from "../../hooks/usePageTitle";

import PropertyConcierge from "./Sections/PropertyConcierge";


function Home() {
  const navigate = useNavigate();
  usePageTitle("Luxury Real Estate in Tangier");

  return (
    <>
      <Hero />
      <ServicesOptimized onSelectService={(service) => navigate(service.to)} />
      <FeaturedProperties />
      <WhyUs />
      <Neighborhoods />
      {/* <LifestyleBento /> */}
      <HumanSection />
      {/* <PrivateList /> */}
      <PropertyConcierge />
      <Footer />

    </>
  );
}

export default Home;
