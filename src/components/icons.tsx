import { cn } from "@/lib/utils";
import { Cloud } from "lucide-react";

export const Icons = {
  Logo: ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <Cloud className={cn("h-6 w-6", className)} {...props} />
  ),
};
