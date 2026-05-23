import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { useSEO } from "../utils/seo";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  useSEO(product ? `${product.name} — S.V.S Products` : "Product — S.V.S Products", product?.spec);
  const brochure = import.meta.env.BASE_URL + "catalogue.pdf";
  const placeholder = import.meta.env.BASE_URL + "images/placeholder.jpg";

  if (!product) {
    return (
      <section className="container py-10">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link className="text-goldenOak underline mt-2 inline-block" to="/products">
          Back to products
        </Link>
      </section>
    );
  }

  return (
    <section className="container py-10">
      <div className="grid md:grid-cols-2 gap-6 items-start">
        <div>
          <img
            src={product.image}
            alt={`${product.name} image`}
            className="rounded-lg shadow-soft"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = placeholder;
            }}
          />
          <div className="mt-4 rounded-lg border p-4">
            <div className="font-semibold mb-2">Diagram (placeholder)</div>
            <svg viewBox="0 0 200 120" className="w-full rounded border">
              <rect x="10" y="10" width="180" height="100" fill="#fff" stroke="#4A4A4A" strokeWidth="2" />
              <line x1="100" y1="10" x2="100" y2="110" stroke="#4A4A4A" />
              <circle cx="98" cy="60" r="3" fill="#C0893B" />
            </svg>
            <div className="text-xs opacity-70 mt-2">Replace with technical diagram</div>
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="mt-1 text-anthracite">Profile: {product.code}</p>
          <p className="mt-1">{product.spec}</p>
          <div className="mt-4">
            <div className="font-semibold">Reinforcement</div>
            <p className="text-sm">{product.reinforcement}</p>
          </div>
          <div className="mt-4">
            <div className="font-semibold">Typical uses</div>
            <ul className="list-disc ml-5 text-sm">
              {product.uses.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>
          <a
            href={brochure}
            download
            className="inline-block mt-4 text-goldenOak underline"
          >
            Download specification brochure (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
