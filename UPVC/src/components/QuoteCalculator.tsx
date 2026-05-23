import { useState, useMemo } from "react";
import { pricing } from "../utils/pricing";
import { useToast } from "./Toast";

type Inputs = {
  widthCm: number;
  heightCm: number;
  quantity: number;
  frameType: "Standard" | "Premium";
  glassType: "Clear" | "Toughened" | "Insulated";
  name: string;
  phone: string;
  email: string;
  colour: string;
  product: string;
  message: string;
};

type Errors = Partial<Record<keyof Inputs, string>>;

export default function QuoteCalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    widthCm: 120,
    heightCm: 120,
    quantity: 1,
    frameType: "Standard",
    glassType: "Clear",
    name: "",
    phone: "",
    email: "",
    colour: "",
    product: "",
    message: ""
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const toast = useToast();

  const areaM2 = useMemo(() => (inputs.widthCm / 100) * (inputs.heightCm / 100), [inputs]);
  const framePrice = useMemo(
    () => areaM2 * pricing.framePerM2[inputs.frameType],
    [areaM2, inputs.frameType]
  );
  const glassPrice = useMemo(
    () => areaM2 * pricing.glassPerM2[inputs.glassType],
    [areaM2, inputs.glassType]
  );
  const laborPrice = pricing.laborPerUnit;
  const unitPrice = framePrice + glassPrice + laborPrice;
  const total = unitPrice * inputs.quantity;

  const validate = () => {
    const e: Errors = {};
    if (isNaN(inputs.widthCm) || inputs.widthCm <= 20 || inputs.widthCm > 500)
      e.widthCm = "Width must be 20–500 cm";
    if (isNaN(inputs.heightCm) || inputs.heightCm <= 20 || inputs.heightCm > 300)
      e.heightCm = "Height must be 20–300 cm";
    if (!Number.isInteger(inputs.quantity) || inputs.quantity < 1 || inputs.quantity > 50)
      e.quantity = "Quantity must be 1–50";
    if (!inputs.name.trim()) e.name = "Name is required";
    if (!/^\+?\d{7,15}$/.test(inputs.phone)) e.phone = "Enter a valid phone number";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inputs.email)) e.email = "Enter a valid email";
    if (!inputs.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const sendQuote = async () => {
    if (!validate()) return;
    const payload = {
      ...inputs,
      areaM2: parseFloat(areaM2.toFixed(3)),
      unitPrice: Math.round(unitPrice),
      total: Math.round(total)
    };
    try {
      setSending(true);
      const apiUrl = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${apiUrl}/api/send-quote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data?.error || "Failed");
      }
      toast.show("Quote sent successfully.", "success");
    } catch {
      toast.show("Unable to send quote. Try again.", "error");
    } finally {
      setSending(false);
    }
  };

  const update = <K extends keyof Inputs>(key: K, value: Inputs[K]) =>
    setInputs((v) => ({ ...v, [key]: value }));

  return (
    <div className="border rounded-lg p-4 shadow-soft">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div>
            <label className="block text-sm mb-1" htmlFor="width">Width (cm)</label>
            <input
              id="width"
              type="number"
              min={20}
              max={500}
              className="w-full border rounded px-3 py-2"
              value={inputs.widthCm}
              onChange={(e) => update("widthCm", parseFloat(e.target.value))}
            />
            {errors.widthCm ? <p className="text-red-600 text-xs mt-1">{errors.widthCm}</p> : null}
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="height">Height (cm)</label>
            <input
              id="height"
              type="number"
              min={20}
              max={300}
              className="w-full border rounded px-3 py-2"
              value={inputs.heightCm}
              onChange={(e) => update("heightCm", parseFloat(e.target.value))}
            />
            {errors.heightCm ? <p className="text-red-600 text-xs mt-1">{errors.heightCm}</p> : null}
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="qty">Quantity</label>
            <input
              id="qty"
              type="number"
              min={1}
              max={50}
              className="w-full border rounded px-3 py-2"
              value={inputs.quantity}
              onChange={(e) => update("quantity", parseInt(e.target.value))}
            />
            {errors.quantity ? <p className="text-red-600 text-xs mt-1">{errors.quantity}</p> : null}
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="frame">Frame Type</label>
            <select
              id="frame"
              className="w-full border rounded px-3 py-2"
              value={inputs.frameType}
              onChange={(e) => update("frameType", e.target.value as Inputs["frameType"])}
            >
              <option>Standard</option>
              <option>Premium</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="glass">Glass Type</label>
            <select
              id="glass"
              className="w-full border rounded px-3 py-2"
              value={inputs.glassType}
              onChange={(e) => update("glassType", e.target.value as Inputs["glassType"])}
            >
              <option>Clear</option>
              <option>Toughened</option>
              <option>Insulated</option>
            </select>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1" htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                className="w-full border rounded px-3 py-2"
                value={inputs.name}
                onChange={(e) => update("name", e.target.value)}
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
                value={inputs.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="+911234567890"
              />
              {errors.phone ? <p className="text-red-600 text-xs mt-1">{errors.phone}</p> : null}
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className="w-full border rounded px-3 py-2"
                value={inputs.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@example.com"
              />
              {errors.email ? <p className="text-red-600 text-xs mt-1">{errors.email}</p> : null}
            </div>
            <div>
              <label className="block text-sm mb-1" htmlFor="colour">Colour</label>
              <input
                id="colour"
                type="text"
                className="w-full border rounded px-3 py-2"
                value={inputs.colour}
                onChange={(e) => update("colour", e.target.value)}
                placeholder="Golden Oak / Anthracite / ..."
              />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="product">Product</label>
            <input
              id="product"
              type="text"
              className="w-full border rounded px-3 py-2"
              value={inputs.product}
              onChange={(e) => update("product", e.target.value)}
              placeholder="e.g., Sliding Door 80mm"
            />
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="message">Message</label>
            <textarea
              id="message"
              className="w-full border rounded px-3 py-2"
              rows={4}
              value={inputs.message}
              onChange={(e) => update("message", e.target.value)}
              placeholder="Any additional details"
            />
            {errors.message ? <p className="text-red-600 text-xs mt-1">{errors.message}</p> : null}
          </div>
          <button
            type="button"
            onClick={sendQuote}
            className={`bg-goldenOak text-white px-5 py-2 rounded hover:opacity-90 transition ${sending ? "opacity-70 cursor-not-allowed" : ""}`}
            disabled={sending}
          >
            {sending ? "Sending..." : "Send Quote"}
          </button>
          <a
            href="https://wa.me/911234567890"
            target="_blank"
            className="inline-block ml-2 text-green-700 hover:underline"
          >
            WhatsApp us
          </a>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Estimate</h3>
          <div className="space-y-2">
            <div className="flex justify-between"><span>Area</span><span>{areaM2.toFixed(2)} m²</span></div>
            <div className="flex justify-between"><span>Frame</span><span>₹ {Math.round(framePrice)}</span></div>
            <div className="flex justify-between"><span>Glass</span><span>₹ {Math.round(glassPrice)}</span></div>
            <div className="flex justify-between"><span>Labor</span><span>₹ {Math.round(laborPrice)}</span></div>
          </div>
          <div className="mt-3 border-t pt-3 flex justify-between font-bold">
            <span>Total</span>
            <span>₹ {Math.round(total)}</span>
          </div>
          <p className="text-xs opacity-70 mt-2">
            Estimates are indicative. Update business phone/WhatsApp in component to route leads.
          </p>
        </div>
      </div>
    </div>
  );
}
