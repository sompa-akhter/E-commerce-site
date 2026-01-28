import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const allProducts = [
  {
    id: "1",
    name: "Classic Leather Watch",
    price: 150,
    image: PlaceHolderImages.find((img) => img.id === "product-1"),
    category: 'best-sellers'
  },
  {
    id: "2",
    name: "Wireless Bluetooth Headphones",
    price: 100,
    image: PlaceHolderImages.find((img) => img.id === "product-2"),
    category: 'best-sellers'
  },
  {
    id: "3",
    name: "Stylish Sunglasses",
    price: 80,
    image: PlaceHolderImages.find((img) => img.id === "product-3"),
    category: 'best-sellers'
  },
  {
    id: "4",
    name: "Minimalist Backpack",
    price: 120,
    image: PlaceHolderImages.find((img) => img.id === "product-4"),
    category: 'new-products'
  },
  {
    id: "5",
    name: "Smart Fitness Tracker",
    price: 200,
    image: PlaceHolderImages.find((img) => img.id === "product-5"),
    category: 'new-products'
  },
  {
    id: "6",
    name: "Modern Desk Lamp",
    price: 60,
    image: PlaceHolderImages.find((img) => img.id === "product-6"),
    category: 'new-products'
  },
];

export function Products({ title }: { title: string }) {
  const productsToShow = title === "Best Sellers"
    ? allProducts.filter(p => p.category === 'best-sellers')
    : allProducts.filter(p => p.category === 'new-products');

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            {title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {productsToShow.map((product) => (
             product.image && <Card key={product.id}>
             <Link href={`/products/${product.id}`}>
               <Image
                 src={product.image.imageUrl}
                 alt={product.name}
                 width={600}
                 height={400}
                 className="rounded-t-lg object-cover w-full aspect-square"
                 data-ai-hint={product.image.imageHint}
               />
             </Link>
             <CardHeader>
               <CardTitle>{product.name}</CardTitle>
             </CardHeader>
             <CardContent>
               <p className="font-semibold">${product.price}</p>
             </CardContent>
             <CardFooter>
               <Button asChild className="w-full">
                 <Link href={`/products/${product.id}`}>View Details</Link>
               </Button>
             </CardFooter>
           </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
