import { Link } from "react-router-dom";
import Layout from "../layouts/Layout";
import Seo from "../components/Seo";

function NotFound() {
  return (
    <Layout>
      <Seo title="Page Not Found" />
      <section className="amz-section amz-404">
        <div className="container text-center">
          <span className="amz-404__code">404</span>
          <h1 className="amz-h2">This page could not be found</h1>
          <p className="amz-lead mx-auto">The page you’re looking for may have moved or no longer exists.</p>
          <Link className="btn-one mt-3" to="/">Back to Home</Link>
        </div>
      </section>
    </Layout>
  );
}

export default NotFound;
