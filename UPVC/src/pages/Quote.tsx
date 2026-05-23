import QuoteCalculator from "../components/QuoteCalculator";
import { useSEO } from "../utils/seo";

export default function Quote() {
  useSEO("Quote Calculator — S.V.S Products", "Get instant estimates for uPVC frames and glass.");
  return (
    <section className="container py-10">
      <h1 className="text-3xl font-bold mb-4">Quote Calculator</h1>
      <QuoteCalculator />
    </section>
  );
}
