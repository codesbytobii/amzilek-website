import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Layout from "../layouts/Layout";
import Seo from "../components/Seo";
import PageTitle from "../components/PageTitle";
import ServiceDetails from "../sections/ServiceDetails";
import Process from "../sections/Process";
import CtaBand from "../sections/CtaBand";

function Services() {
  const { hash } = useLocation();

  // Scroll to /services#export etc. when linked from elsewhere
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <Layout>
      <Seo title="Services" description="Export and import of agricultural produce, logistics services and general trading by Amzilek Nigeria Limited." />
      <PageTitle title="Our Services" text="Agricultural produce, logistics and trade, all handled by one team." />
      <ServiceDetails />
      <Process />
      <CtaBand />
    </Layout>
  );
}

export default Services;
