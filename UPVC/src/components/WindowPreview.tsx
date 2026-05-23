export default function WindowPreview({ color }: { color: string }) {
  return (
    <div className="rounded-lg border shadow-soft p-4 bg-white">
      <div className="aspect-video rounded-lg overflow-hidden border-4" style={{ borderColor: color }}>
        <div className="grid grid-cols-2 gap-2 p-2 bg-gray-50 h-full">
          <div className="bg-white rounded" />
          <div className="bg-white rounded" />
        </div>
      </div>
      <div className="mt-2 text-sm">Preview frame color applied</div>
    </div>
  );
}
