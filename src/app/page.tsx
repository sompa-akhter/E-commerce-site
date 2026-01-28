import { Hero } from "@/components/sections/hero";
import { Products } from "@/components/sections/products";

export default function Home() {
  return (
    <>
      <Hero />
      <Products title="Best Sellers" />
      <Products title="New Products" />
    </>
  );
}
