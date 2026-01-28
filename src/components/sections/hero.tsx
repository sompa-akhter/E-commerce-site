import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const heroImage = PlaceHolderImages.find((img) => img.id === "hero-image");

export function Hero() {
  return (
    <section className="relative h-[80vh] min-h-[600px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
      <div className="relative z-10 flex h-full items-center justify-center text-center">
        <div className="container max-w-4xl space-y-6">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            Elevate Your Enterprise with Altitude Cloud
          </h1>
          <p className="text-lg text-gray-200 md:text-xl">
            Unleash unparalleled performance, security, and scalability. We are the trusted cloud partner for the world's leading businesses.
          </p>
          <div>
            <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="#consultation">Request a Consultation</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
