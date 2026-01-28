import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Altitude Cloud's infrastructure has been a game-changer for our scalability. Their support is second to none, allowing us to focus on innovation.",
    name: "Jane Doe",
    title: "CTO, Innovate Inc.",
    avatarId: "avatar-1",
    logoId: "logo-1",
  },
  {
    quote: "The reliability and performance we've experienced with Altitude Cloud are unmatched. We've seen a 40% improvement in our application response times.",
    name: "John Smith",
    title: "Head of Engineering, TechGurus",
    avatarId: "avatar-2",
    logoId: "logo-2",
  },
  {
    quote: "Migrating to Altitude Cloud was seamless. Their enterprise-grade security features give us peace of mind and help us meet compliance requirements effortlessly.",
    name: "Emily White",
    title: "CIO, Global Solutions",
    avatarId: "avatar-3",
    logoId: "logo-3",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            Trusted by Industry Leaders
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Hear what our customers have to say about their experience with Altitude Cloud.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
              const avatar = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
              const logo = PlaceHolderImages.find(p => p.id === testimonial.logoId);
              return (
                <CarouselItem key={index} className="md:basis-1/2">
                  <div className="p-1">
                    <Card className="h-full">
                      <CardContent className="flex flex-col items-start justify-between h-full p-6 space-y-4">
                        <Quote className="h-8 w-8 text-primary/50" />
                        <p className="text-lg italic text-foreground/80 flex-grow">
                          &ldquo;{testimonial.quote}&rdquo;
                        </p>
                        <div className="flex items-center gap-4 pt-4 border-t w-full">
                          {avatar && (
                            <Avatar>
                              <AvatarImage src={avatar.imageUrl} alt={testimonial.name} data-ai-hint={avatar.imageHint} />
                              <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                          )}
                          <div>
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                          </div>
                        </div>
                        {logo && (
                            <Image
                                src={logo.imageUrl}
                                alt={`${testimonial.title} logo`}
                                width={140}
                                height={40}
                                className="object-contain self-start mt-2"
                                data-ai-hint={logo.imageHint}
                            />
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
