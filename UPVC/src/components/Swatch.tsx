type SwatchProps = {
  name: string;
  color: string;
  selected?: boolean;
  onSelect?: () => void;
};

export default function Swatch({ name, color, selected, onSelect }: SwatchProps) {
  return (
    <button
      type="button"
      className={`p-3 rounded-lg border shadow-soft transition hover:scale-[1.02] ${
        selected ? "ring-2 ring-accent" : ""
      }`}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <div className="flex items-center gap-3">
        <span className="h-10 w-10 rounded" style={{ backgroundColor: color }} />
        <span className="font-medium">{name}</span>
      </div>
    </button>
  );
}
