type Spec = {
  label: string;
  value: string;
  unit?: string;
  compliance?: string[];
};

export default function SpecTable({ specs }: { specs: Spec[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border shadow-soft">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="text-left px-4 py-3">Property</th>
            <th className="text-left px-4 py-3">Value</th>
            <th className="text-left px-4 py-3">Compliance</th>
          </tr>
        </thead>
        <tbody>
          {specs.map((s) => (
            <tr key={s.label} className="border-t">
              <td className="px-4 py-3">{s.label}</td>
              <td className="px-4 py-3">
                <span className="font-medium">{s.value}</span>
                {s.unit ? <span className="opacity-70 ml-1">{s.unit}</span> : null}
              </td>
              <td className="px-4 py-3">
                {s.compliance?.map((c) => (
                  <span
                    key={c}
                    className="inline-block text-xs bg-green-100 text-green-800 px-2 py-1 rounded mr-2"
                  >
                    {c}
                  </span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
