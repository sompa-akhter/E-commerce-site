import { Hero } from "@/components/sections/hero";
import { Products } from "@/components/sections/products";
import { Testimonials } from "@/components/sections/testimonials";
import { Consultation } from "@/components/sections/consultation";

export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <Testimonials />
      <Consultation />
    </>
  );
}
