import Header from "../components/Header";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";
import WhatsAppButton from "../components/WhatsAppButton";

const Layout = ({ children }) => (
  <div className="page-wrapper">
    <Header />
    <main>{children}</main>
    <Footer />
    <WhatsAppButton />
    <BackToTop />
  </div>
);

export default Layout;
