import Hero from "../components/Hero";
import CTA from "../components/CTA";
import Testimonials from "../components/Testimonials";
import Swatch from "../components/Swatch";
import { COLOURS } from "../data/colours";
import { useState } from "react";
import { useSEO } from "../utils/seo";

export default function Home() {
  useSEO("S.V.S Products — Premium Doors & Windows", "Energy-efficient, durable uPVC doors and windows.");
  const [selected, setSelected] = useState(COLOURS[0]);
  const base = import.meta.env.BASE_URL;
  const PLACEHOLDER = base + "images/placeholder.jpg";
  const IMAGE_MAP: Record<string, string> = {
    "Golden Oak": "window-golden-oak.jpg",
    "Mahogany": "window-mahogany.jpg",
    "Walnut": "window-walnut.jpg",
    "Matt Black": "window-matt-black.jpg",
    "Anthracite Grey": "window-anthracite-grey.jpg"
  };
  const src = base + "images/windows/" + (IMAGE_MAP[selected.name] ?? "");

  return (
    <>
      <Hero />
      <section className="container py-10">
        <h2 className="text-2xl font-bold mb-4">Benefits</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="border rounded-lg p-4 shadow-soft">
            <div className="font-semibold">Energy Efficiency</div>
            <p className="text-sm text-anthracite mt-1">Multi-chamber profiles reduce heat exchange.</p>
          </div>
          <div className="border rounded-lg p-4 shadow-soft">
            <div className="font-semibold">Acoustic Comfort</div>
            <p className="text-sm text-anthracite mt-1">Seals and glass options minimize noise.</p>
          </div>
          <div className="border rounded-lg p-4 shadow-soft">
            <div className="font-semibold">Weather Resistant</div>
            <p className="text-sm text-anthracite mt-1">UV-stable surfaces withstand harsh climates.</p>
          </div>
        </div>
      </section>

      <section className="container py-10">
        <h2 className="text-2xl font-bold mb-4">Colour Swatches</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="grid grid-cols-2 gap-3">
            {COLOURS.map((c) => (
              <Swatch
                key={c.name}
                name={c.name}
                color={c.hex}
                selected={selected.name === c.name}
                onSelect={() => setSelected(c)}
              />
            ))}
          </div>
          <div className="flex items-center justify-center">
            <img
              src={src}
              alt={`${selected.name} window preview`}
              className="w-full h-auto max-w-[720px] object-cover rounded-xl shadow-lg"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = PLACEHOLDER;
              }}
            />
          </div>
        </div>
      </section>

      <Testimonials />
      <CTA />
    </>
  );
}
