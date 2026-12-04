import Layout from "../layouts/Layout";
import Seo from "../components/Seo";
import PageTitle from "../components/PageTitle";
import ContactSection from "../sections/ContactSection";

function Contact() {
  return (
    <Layout>
      <Seo title="Contact Us" description="Contact Amzilek Nigeria Limited at Rabiat Ajoke Shopping Plaza, Molete, Ibadan. Call +234 805 040 0579." />
      <PageTitle title="Contact Us" text="Call, email or visit us. We're happy to help." />
      <ContactSection />
    </Layout>
  );
}

export default Contact;
