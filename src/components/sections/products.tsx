import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Server, Database, Container, LineChart } from "lucide-react";

const products = [
  {
    icon: Server,
    title: "Compute Engine",
    description: "Scalable virtual machines to power your most demanding workloads, from development to enterprise-grade applications.",
    features: ["Custom machine types", "Global network", "Per-second billing", "Live migration"],
    price: "Starting at $24.50/mo",
  },
  {
    icon: Database,
    title: "Cloud Storage",
    description: "Infinitely scalable, durable, and highly available object storage for all your data needs, from archives to rich media.",
    features: ["Global edge caching", "Object lifecycle management", "Versioning", "Multiple storage classes"],
    price: "Pay-as-you-go",
  },
  {
    icon: Container,
    title: "Kubernetes Engine",
    description: "Managed Kubernetes service for running containerized applications at scale, with auto-scaling and multi-cluster support.",
    features: ["Autopilot mode", "GKE Sandbox", "Cloud Run integration", "Enterprise-ready"],
    price: "Free control plane",
  },
  {
    icon: LineChart,
    title: "Big Data Analytics",
    description: "A comprehensive suite of tools for data warehousing, real-time analytics, and machine learning at petabyte scale.",
    features: ["Serverless data warehouse", "Streaming analytics", "AI Platform integration", "Business intelligence"],
    price: "On-demand pricing",
  },
];

export function Products() {
  return (
    <section id="products" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            Enterprise-Grade Cloud Products
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A comprehensive suite of cloud solutions built for security, reliability, and scale.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Card key={product.title} className="flex flex-col">
              <CardHeader className="items-start">
                <div className="bg-primary/10 p-3 rounded-full mb-4">
                  <product.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{product.title}</CardTitle>
                <CardDescription className="text-base">{product.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-accent" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex-col items-start gap-2">
                 <p className="font-semibold">{product.price}</p>
                 <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
