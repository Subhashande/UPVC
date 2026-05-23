import CTA from "../components/CTA";
import { useSEO } from "../utils/seo";

export default function About() {
  useSEO("About — S.V.S Products", "Manufacturing quality and sustainability at S.V.S Products.");

  return (
    <section className="container py-10">
      <h1 className="text-3xl font-bold mb-4">Our Story</h1>
      <p className="text-anthracite">
        Built on precision engineering and sustainable practices, our uPVC systems deliver comfort, safety,
        and design freedom. We source certified materials and maintain rigorous quality control across
        extrusion, reinforcement, and assembly.
      </p>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <div className="border rounded-lg p-4 shadow-soft">
          <div className="font-semibold">Manufacturing</div>
          <p className="text-sm mt-1">Multi-stage QA with certified test reports.</p>
        </div>
        <div className="border rounded-lg p-4 shadow-soft">
          <div className="font-semibold">Reinforcement</div>
          <p className="text-sm mt-1">Steel reinforcement ensures long-term structural stability.</p>
        </div>
        <div className="border rounded-lg p-4 shadow-soft">
          <div className="font-semibold">Installation</div>
          <p className="text-sm mt-1">Experienced teams deliver neat, reliable fittings.</p>
        </div>
      </div>
      <CTA />
    </section>
  );
}
