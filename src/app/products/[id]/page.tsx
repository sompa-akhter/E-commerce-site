import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { notFound } from "next/navigation";

const products = [
  {
    id: "1",
    name: "Classic Leather Watch",
    price: 150,
    description: "A timeless timepiece with a genuine leather strap. This classic watch adds a touch of sophistication to any outfit. It features a stainless steel case and a scratch-resistant mineral glass.",
    images: [
      PlaceHolderImages.find((img) => img.id === "product-1-a"),
      PlaceHolderImages.find((img) => img.id === "product-1-b"),
      PlaceHolderImages.find((img) => img.id === "product-1-c"),
    ],
  },
  {
    id: "2",
    name: "Wireless Bluetooth Headphones",
    price: 100,
    description: "Immerse yourself in high-quality sound with these wireless Bluetooth headphones. They offer a comfortable fit, long battery life, and noise-cancellation technology for an uninterrupted listening experience.",
    images: [
      PlaceHolderImages.find((img) => img.id === "product-2-a"),
      PlaceHolderImages.find((img) => img.id === "product-2-b"),
      PlaceHolderImages.find((img) => img.id === "product-2-c"),
    ],
  },
  {
    id: "3",
    name: "Stylish Sunglasses",
    price: 80,
    description: "Protect your eyes and look great with these stylish sunglasses. They feature UV400 protection and are made with lightweight, durable materials for all-day comfort.",
    images: [
      PlaceHolderImages.find((img) => img.id === "product-3-a"),
      PlaceHolderImages.find((img) => img.id === "product-3-b"),
      PlaceHolderImages.find((img) => img.id === "product-3-c"),
    ],
  },
  {
    id: "4",
    name: "Minimalist Backpack",
    price: 120,
    description: "A sleek and functional backpack for your daily commute or weekend adventures. It has multiple compartments to keep your belongings organized and is made from water-resistant fabric.",
    images: [
      PlaceHolderImages.find((img) => img.id === "product-4-a"),
      PlaceHolderImages.find((img) => img.id === "product-4-b"),
      PlaceHolderImages.find((img) => img.id === "product-4-c"),
    ],
  },
    {
    id: "5",
    name: "Smart Fitness Tracker",
    price: 200,
    description: "Track your fitness goals with this smart tracker. It monitors your heart rate, steps, and sleep patterns. It also syncs with your smartphone to provide notifications and call alerts.",
    images: [
        PlaceHolderImages.find((img) => img.id === "product-5-a"),
        PlaceHolderImages.find((img) => img.id === "product-5-b"),
        PlaceHolderImages.find((img) => img.id === "product-5-c"),
    ],
    },
    {
    id: "6",
    name: "Modern Desk Lamp",
    price: 60,
    description: "Illuminate your workspace with this modern desk lamp. It features adjustable brightness levels and a flexible neck to direct light where you need it most. The minimalist design complements any decor.",
    images: [
        PlaceHolderImages.find((img) => img.id === "product-6-a"),
        PlaceHolderImages.find((img) => img.id === "product-6-b"),
        PlaceHolderImages.find((img) => img.id === "product-6-c"),
    ],
    },
];

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container py-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/products">Products</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{product.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="grid md:grid-cols-2 gap-12 mt-8">
        <div>
          <Carousel>
            <CarouselContent>
              {product.images.map((image, index) => (
                image && <CarouselItem key={index}>
                  <Image
                    src={image.imageUrl}
                    alt={`${product.name} - image ${index + 1}`}
                    width={800}
                    height={800}
                    className="rounded-lg object-cover w-full aspect-square"
                    data-ai-hint={image.imageHint}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
        <div className="space-y-6">
          <h1 className="text-4xl font-bold">{product.name}</h1>
          <p className="text-3xl font-semibold">${product.price}</p>
          <div>
            <h2 className="text-xl font-semibold mb-2">Quick Overview</h2>
            <p className="text-muted-foreground">{product.description}</p>
          </div>
          <Button size="lg">Add to Cart</Button>
        </div>
      </div>
    </div>
  );
}
