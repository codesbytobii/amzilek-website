import Layout from "../layouts/Layout";
import Seo from "../components/Seo";
import PageTitle from "../components/PageTitle";
import ProductsGrid from "../sections/ProductsGrid";
import CtaBand from "../sections/CtaBand";

function Products() {
  return (
    <Layout>
      <Seo title="Products" description="Agricultural produce supplied by Amzilek Nigeria Limited: seeds, nuts, spices, grains and more." />
      <PageTitle title="Our Products" text="Nigerian agricultural produce, cleaned, graded and bagged to your specification." />
      <ProductsGrid showHeading={false} />
      <CtaBand />
    </Layout>
  );
}

export default Products;
