import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="container py-10">
      <div className="rounded-lg bg-gradient-to-r from-goldenOak to-accent-soft text-mattBlack p-8 shadow-soft">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Ready to upgrade to uPVC?</h2>
            <p className="mt-2">Get an instant estimate and a tailored consultation.</p>
          </div>
          <div className="flex md:justify-end">
            <Link
              to="/quote"
              className="bg-mattBlack text-white px-6 py-3 rounded hover:opacity-90 transition"
            >
              Get Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
