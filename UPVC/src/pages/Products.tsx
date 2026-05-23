import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import CTA from "../components/CTA";
import { useSEO } from "../utils/seo";

export default function Products() {
  useSEO("Products — S.V.S Products", "Casement, Sliding, and Auxiliary uPVC systems.");
  const groups = {
    Casement: products.filter((p) => p.category === "Casement"),
    Sliding: products.filter((p) => p.category === "Sliding"),
    Auxiliary: products.filter((p) => p.category === "Auxiliary")
  };
  const brochure = import.meta.env.BASE_URL + "catalogue.pdf";
  return (
    <section className="container py-10">
      <h1 className="text-3xl font-bold mb-4">Product Range</h1>
      {Object.entries(groups).map(([cat, list]) => (
        <div key={cat} className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">{cat}</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      ))}
      <div className="mt-6">
        <a
          className="text-goldenOak underline"
          href={brochure}
          download
        >
          Download brochure (PDF)
        </a>
      </div>
      <CTA />
    </section>
  );
}