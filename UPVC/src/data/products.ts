const base = import.meta.env.BASE_URL;

export type Product = {
  id: string;
  name: string;
  code: string;
  category: "Casement" | "Sliding" | "Auxiliary";
  spec: string;
  image: string;
  reinforcement: string;
  uses: string[];
};

export const products: Product[] = [
  {
    id: "casement-60",
    name: "Casement Window 60mm",
    code: "UPVC-C60",
    category: "Casement",
    spec: "60mm profile • Double seal • Multi-chamber",
    image: base + "images/casement-profiles-1.jpg",
    reinforcement: "Galvanized steel reinforcement in frame & sash",
    uses: ["Bedrooms", "Living rooms", "Offices"]
  },
  {
    id: "sliding-80",
    name: "Sliding Door 80mm",
    code: "UPVC-S80",
    category: "Sliding",
    spec: "80mm profile • Smooth rollers • High acoustics",
    image: base + "images/sliding-profiles-1.jpg",
    reinforcement: "Aluminum rail with steel core",
    uses: ["Balconies", "Patios", "Showrooms"]
  },
  {
    id: "aux-mosquito",
    name: "Auxiliary Mosquito Mesh",
    code: "UPVC-A30",
    category: "Auxiliary",
    spec: "Durable mesh • Easy detach",
    image: base + "images/auxiliary-profiles.jpg",
    reinforcement: "Rigid PVC frame structure",
    uses: ["Kitchens", "Bedrooms", "Balconies"]
  }
];
