import Layout from "../layouts/Layout";
import Seo from "../components/Seo";
import Hero from "../sections/Hero";
import AboutIntro from "../sections/AboutIntro";
import ServicesGrid from "../sections/ServicesGrid";
import ProductsGrid from "../sections/ProductsGrid";
import WhyUs from "../sections/WhyUs";
import Process from "../sections/Process";
import CtaBand from "../sections/CtaBand";

function Home() {
  return (
    <Layout>
      <Seo description="Amzilek Nigeria Limited: import and export of agricultural produce, logistics services and general trading from Ibadan, Nigeria." />
      <Hero />
      <AboutIntro />
      <ServicesGrid />
      <ProductsGrid />
      <WhyUs />
      <Process />
      <CtaBand />
    </Layout>
  );
}

export default Home;
