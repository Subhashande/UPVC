import { COLOURS } from "../data/colours";
import Swatch from "../components/Swatch";
import { useState } from "react";
import { useSEO } from "../utils/seo";
const base = import.meta.env.BASE_URL;
const PLACEHOLDER = base + "images/placeholder.jpg";
const IMAGE_MAP: Record<string, string> = {
  "Golden Oak": "window-golden-oak.jpg",
  "Mahogany": "window-mahogany.jpg",
  "Walnut": "window-walnut.jpg",
  "Matt Black": "window-matt-black.jpg",
  "Anthracite Grey": "window-anthracite-grey.jpg"
};

export default function Colours() {
  useSEO("Colours — S.V.S Products", "Golden Oak, Mahogany, Walnut, Matt Black, Anthracite Grey.");
  const [selected, setSelected] = useState(COLOURS[0]);
  const src = base + "images/windows/" + (IMAGE_MAP[selected.name] ?? "");
  return (
    <section className="container py-10">
      <h1 className="text-3xl font-bold mb-4">Colours</h1>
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
  );
}
