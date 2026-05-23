import ClientsGrid from "../components/ClientsGrid";
import { useSEO } from "../utils/seo";

export default function Clients() {
  useSEO("Clients — S.V.S Products", "Trusted by leading builders and homeowners.");
  return (
    <section className="container py-10">
      <h1 className="text-3xl font-bold mb-4">Clients</h1>
      <ClientsGrid />
    </section>
  );
}
