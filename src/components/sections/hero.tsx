import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const heroImages = [
  PlaceHolderImages.find((img) => img.id === "hero-image"),
  PlaceHolderImages.find((img) => img.id === "hero-image-2"),
  PlaceHolderImages.find((img) => img.id === "hero-image-3"),
].filter(Boolean);

export function Hero() {
  return (
    <section className="relative w-full">
      <Carousel>
        <CarouselContent>
          {heroImages.map((heroImage, index) => (
            heroImage && <CarouselItem key={index}>
              <div className="relative h-[60vh] min-h-[400px] w-full">
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover"
                  priority={index === 0}
                  data-ai-hint={heroImage.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                <div className="relative z-10 flex h-full items-center justify-center text-center">
                  <div className="container max-w-4xl space-y-6">
                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl font-headline">
                      Discover Your Next Favorite Thing
                    </h1>
                    <p className="text-lg text-gray-200 md:text-xl">
                      Shop our latest collection of high-quality products.
                    </p>
                    <div>
                      <Button size="lg" asChild>
                        <Link href="/products">Shop Now</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4" />
        <CarouselNext className="right-4" />
      </Carousel>
    </section>
  );
}
