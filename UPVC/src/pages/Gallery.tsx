import GalleryGrid from "../components/GalleryGrid";
import { useSEO } from "../utils/seo";
const images = [
    import.meta.env.BASE_URL + "images/gallery/gallery-1.jpg",
    import.meta.env.BASE_URL + "images/gallery/gallery-2.jpg",
    import.meta.env.BASE_URL + "images/gallery/gallery-3.jpg",
    import.meta.env.BASE_URL + "images/gallery/gallery-4.jpg",
    import.meta.env.BASE_URL + "images/gallery/gallery-5.jpg",
    import.meta.env.BASE_URL + "images/gallery/gallery-6.jpg",
  ];

export default function Gallery() {
  useSEO("Gallery — S.V.S Products", "Installation photos showcasing finishes and configurations.");
  return (
    <section className="container py-10">
      <h1 className="text-3xl font-bold mb-4">Gallery</h1>
      <GalleryGrid images={images} />
    </section>
  );
}
