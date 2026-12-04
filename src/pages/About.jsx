import Layout from "../layouts/Layout";
import Seo from "../components/Seo";
import PageTitle from "../components/PageTitle";
import AboutIntro from "../sections/AboutIntro";
import WhyUs from "../sections/WhyUs";
import Process from "../sections/Process";
import Faq from "../sections/Faq";
import CtaBand from "../sections/CtaBand";

function About() {
  return (
    <Layout>
      <Seo title="About Us" description="Learn about Amzilek Nigeria Limited, an Ibadan-based agro trade and logistics company." />
      <PageTitle title="About Us" text="An Ibadan-based company in agricultural trade, logistics and general supply." />
      <AboutIntro showButton={false} />
      <WhyUs />
      <Process />
      <Faq />
      <CtaBand />
    </Layout>
  );
}

export default About;
