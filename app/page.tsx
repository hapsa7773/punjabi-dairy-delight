

import type { Metadata } from "next";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";

export const metadata: Metadata = {
  title: {
    absolute: "Punjabi Dairy Delight | Shudh A2 Cow Ghee, Pathankot",
  },
  description:
    "Punjabi Dairy Delight brings you Shudh A2 Cow Ghee in 500ml, 1 Litre and 5 Litre packs. Taste the origin of purity.",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedProducts />
    </main>
  );
}

