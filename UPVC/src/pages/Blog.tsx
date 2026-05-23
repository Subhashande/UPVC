import { useSEO } from "../utils/seo";
import { Link } from "react-router-dom";

type Post = { title: string; excerpt: string; date: string; slug: string };
const posts: Post[] = [
  {
    title: "uPVC vs. Aluminum: Which is better for homes?",
    excerpt: "A quick comparison across insulation, maintenance, and durability.",
    date: "2025-01-05",
    slug: "upvc-vs-aluminum"
  },
  {
    title: "Choosing the right glass type",
    excerpt: "Clear, toughened or insulated — impact on acoustics and energy.",
    date: "2025-02-12",
    slug: "glass-types-guide"
  },
  {
    title: "Care & maintenance tips",
    excerpt: "Simple cleaning routines to keep frames and seals performing.",
    date: "2025-03-22",
    slug: "care-maintenance"
  }
];

export default function Blog() {
  useSEO("Blog — S.V.S Products", "Guides and insights for doors and windows.");
  return (
    <section className="container py-10">
      <h1 className="text-3xl font-bold mb-4">Blog</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {posts.map((p) => (
          <article key={p.slug} className="border rounded-lg p-4 shadow-soft">
            <div className="text-xs opacity-70">{new Date(p.date).toDateString()}</div>
            <h2 className="text-xl font-semibold mt-1">{p.title}</h2>
            <p className="text-sm text-anthracite mt-1">{p.excerpt}</p>
            <Link to="#" className="text-goldenOak underline mt-2 inline-block">
              Read more
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
