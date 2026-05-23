import ContactForm from "../components/ContactForm";
import { useSEO } from "../utils/seo";

export default function Contact() {
  useSEO("Contact — S.V.S Products", "Reach us via phone, WhatsApp, or the contact form.");
  return (
    <section className="container py-10">
      <h1 className="text-3xl font-bold mb-4">Contact</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <ContactForm />
          <div className="mt-4 flex gap-3">
            <a href="tel:+919949575707" className="bg-mattBlack text-white px-4 py-2 rounded">
              Call
            </a>
            <a
              href="https://wa.me/919949575707"
              target="_blank"
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              WhatsApp
            </a>
          </div>
        </div>
        <div>
          <div className="rounded-lg overflow-hidden shadow-soft">
            <iframe
              title="S.V.S Products Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3813.1742460613845!2d81.8483321!3d17.1121175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37a78361093125%3A0x6331a9829986348f!2sS.V.S%20PRODUCTS!5e0!3m2!1sen!2sin!4v1716300000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              className="border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="mt-3 text-sm font-medium">
            Opp Delhi Public School, Diwancheruvu, Rajanagaram Mandal, Rajamahendravaram.
          </div>
        </div>
      </div>
    </section>
  );
}
