type GalleryGridProps = { images: string[] };

export default function GalleryGrid({ images }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {images.map((src, i) => {
        const isGallery2 = src.includes("gallery-2.jpg");
        return (
          <div key={i} className="overflow-hidden rounded-lg shadow-soft hover:shadow-lg transition-shadow bg-gray-100">
            <img
              src={src}
              alt={`Installation ${i + 1}`}
              className={`w-full h-[400px] object-cover transition-transform duration-500 hover:scale-105 ${
                isGallery2 ? "object-[center_35%]" : "object-center"
              }`}
              loading="lazy"
            />
          </div>
        );
      })}
    </div>
  );
}
