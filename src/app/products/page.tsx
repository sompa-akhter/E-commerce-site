import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const products = [
  {
    id: "1",
    name: "Classic Leather Watch",
    price: 150,
    image: PlaceHolderImages.find((img) => img.id === "product-1"),
  },
  {
    id: "2",
    name: "Wireless Bluetooth Headphones",
    price: 100,
    image: PlaceHolderImages.find((img) => img.id === "product-2"),
  },
  {
    id: "3",
    name: "Stylish Sunglasses",
    price: 80,
    image: PlaceHolderImages.find((img) => img.id === "product-3"),
  },
  {
    id: "4",
    name: "Minimalist Backpack",
    price: 120,
    image: PlaceHolderImages.find((img) => img.id === "product-4"),
  },
  {
    id: "5",
    name: "Smart Fitness Tracker",
    price: 200,
    image: PlaceHolderImages.find((img) => img.id === "product-5"),
  },
  {
    id: "6",
    name: "Modern Desk Lamp",
    price: 60,
    image: PlaceHolderImages.find((img) => img.id === "product-6"),
  },
];

export default function ProductsPage() {
  return (
    <div className="container py-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Products</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="grid md:grid-cols-4 gap-8 mt-8">
        <div className="md:col-span-1">
          <Accordion type="multiple" defaultValue={["categories"]}>
            <AccordionItem value="categories">
              <AccordionTrigger className="text-lg font-semibold">
                Categories
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2">
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground">
                      Watches
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground">
                      Headphones
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground">
                      Eyewear
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground">
                      Bags
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground">
                      Electronics
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground">
                      Home Goods
                    </Link>
                  </li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        <div className="md:col-span-3">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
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
      </div>
    </div>
  );
}
