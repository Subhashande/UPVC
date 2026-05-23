import { Link } from "react-router-dom";
const building = import.meta.env.BASE_URL + "images/building.jpg";

export default function Hero() {
  return (
    <section className="container py-10 md:py-16 animate-fadeIn">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Elegant uPVC Doors & Windows built for decades
          </h1>
          <p className="mt-4 text-anthracite">
            Weather-resistant, energy-efficient and secure systems tailored for homes and commercial spaces.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/quote" className="bg-goldenOak text-white px-5 py-3 rounded shadow-soft hover:opacity-90 transition">
              Get Instant Estimate
            </Link>
            <Link to="/products" className="border border-anthracite px-5 py-3 rounded hover:bg-accent-soft/30 transition">
              Explore Products
            </Link>
          </div>
        </div>
        <div className="relative">
          <img src={building} alt="Building with uPVC windows" className="w-full h-auto object-cover rounded-xl shadow-lg" />
          <span className="absolute -bottom-4 -right-4 bg-white px-3 py-1 rounded shadow-soft text-sm">
            Premium finishes: Golden Oak • Walnut • Anthracite
          </span>
        </div>
      </div>
    </section>
  );
}
