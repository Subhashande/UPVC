import { useState } from "react";
import { useToast } from "./Toast";

type Form = { name: string; phone: string; message: string };

export default function ContactForm() {
  const [form, setForm] = useState<Form>({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Partial<Form>>({});
  const toast = useToast();

  const validate = () => {
    const e: Partial<Form> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^\+?\d{7,15}$/.test(form.phone)) e.phone = "Enter a valid phone number";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    toast.show("Message sent. We will contact you shortly.", "success");
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <label className="block text-sm mb-1" htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          className="w-full border rounded px-3 py-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Your full name"
        />
        {errors.name ? <p className="text-red-600 text-xs mt-1">{errors.name}</p> : null}
      </div>
      <div>
        <label className="block text-sm mb-1" htmlFor="phone">Phone</label>
        <input
          id="phone"
          type="tel"
          className="w-full border rounded px-3 py-2"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="+911234567890"
        />
        {errors.phone ? <p className="text-red-600 text-xs mt-1">{errors.phone}</p> : null}
      </div>
      <div>
        <label className="block text-sm mb-1" htmlFor="message">Message</label>
        <textarea
          id="message"
          className="w-full border rounded px-3 py-2"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your project"
        />
        {errors.message ? <p className="text-red-600 text-xs mt-1">{errors.message}</p> : null}
      </div>
      <button type="submit" className="bg-goldenOak text-white px-5 py-2 rounded hover:opacity-90 transition">
        Send Message
      </button>
    </form>
  );
}
