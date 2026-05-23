import { Link } from "react-router-dom";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  const placeholder = import.meta.env.BASE_URL + "images/placeholder.jpg";
  return (
    <Link
      to={`/products/${product.id}`}
      className="block border rounded-xl p-4 hover:shadow-soft transition group"
      aria-label={`View ${product.name} details`}
    >
      <div className="aspect-video bg-gray-100 rounded-xl mb-3 overflow-hidden">
        <img
          src={product.image}
          alt={`${product.name} preview`}
          className="w-full h-full object-cover rounded-xl shadow-lg group-hover:scale-105 transition"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = placeholder;
          }}
        />
      </div>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{product.name}</h3>
        <span className="text-xs bg-accent-soft/40 text-mattBlack px-2 py-1 rounded">
          {product.category}
        </span>
      </div>
      <p className="text-sm mt-1 text-anthracite">Profile: {product.code}</p>
      <p className="text-sm mt-1 text-anthracite">{product.spec}</p>
    </Link>
  );
}
