type Testimonial = { name: string; quote: string; location: string };

const items: Testimonial[] = [
  { name: "Riya", quote: "Silent, sturdy, and beautiful windows.", location: "Mumbai" },
  { name: "Arjun", quote: "Installation was quick and precise.", location: "Bengaluru" },
  { name: "Fatima", quote: "Great thermal insulation. Energy bills dropped.", location: "Hyderabad" }
];

export default function Testimonials() {
  return (
    <section className="container py-10">
      <h2 className="text-2xl font-bold mb-4">What clients say</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {items.map((t) => (
          <div key={t.name} className="border rounded-lg p-4 shadow-soft">
            <p className="italic">“{t.quote}”</p>
            <div className="mt-2 text-sm opacity-80">
              {t.name} • {t.location}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
