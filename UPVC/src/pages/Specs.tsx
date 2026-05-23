import SpecTable from "../components/SpecTable";
import { LAB_SPECS } from "../data/specs";
import { useSEO } from "../utils/seo";
const testReport = import.meta.env.BASE_URL + "images/test-report.jpg";

export default function Specs() {
  useSEO("Technical Specs — S.V.S Products", "Certified lab test values and compliance badges.");
  const brochure = import.meta.env.BASE_URL + "catalogue.pdf";
  return (
    <section className="container py-10">
      <h1 className="text-3xl font-bold mb-4">Technical Specifications</h1>
      <img src={testReport} alt="Certified test report" className="w-full h-auto object-cover rounded-xl shadow-lg mb-4" />
      <SpecTable specs={LAB_SPECS} />
      <div className="mt-4">
        <a className="text-goldenOak underline" href={brochure} download>
          Download full catalogue (PDF)
        </a>
      </div>
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="border rounded-lg p-4 shadow-soft">
          <div className="font-semibold">ASTM</div>
          <p className="text-sm">American Society for Testing and Materials</p>
        </div>
        <div className="border rounded-lg p-4 shadow-soft">
          <div className="font-semibold">ISO</div>
          <p className="text-sm">International Organization for Standardization</p>
        </div>
        <div className="border rounded-lg p-4 shadow-soft">
          <div className="font-semibold">DIN</div>
          <p className="text-sm">German Institute for Standardization</p>
        </div>
      </div>
    </section>
  );
}
