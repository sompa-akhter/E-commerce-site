import { cn } from "@/lib/utils";
import { ShoppingBag } from "lucide-react";

export const Icons = {
  Logo: ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <ShoppingBag className={cn("h-6 w-6", className)} {...props} />
  ),
};
