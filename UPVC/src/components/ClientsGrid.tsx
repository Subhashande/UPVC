const clientsImg = import.meta.env.BASE_URL + "images/clients.jpg";

export default function ClientsGrid() {
  return (
    <section className="container py-10">
      <h2 className="text-2xl font-bold mb-4">Trusted by</h2>
      <img src={clientsImg} alt="Clients logos collage" className="w-full h-auto object-cover rounded-xl shadow-lg" />
    </section>
  );
}
