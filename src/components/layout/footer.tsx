import { Icons } from "@/components/icons";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Icons.Logo className="h-6 w-6 text-primary" />
              <span className="font-bold">
                My E-Commerce
              </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Your one-stop shop for everything you need.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">Home</Link></li>
              <li><Link href="/products" className="text-muted-foreground hover:text-foreground">Products</Link></li>
              <li><Link href="/login" className="text-muted-foreground hover:text-foreground">Login</Link></li>
              <li><Link href="/signup" className="text-muted-foreground hover:text-foreground">Sign Up</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">My Account</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">My Account</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Wishlist</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Cart</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <p className="text-muted-foreground text-sm">
              123 Commerce St.<br />
              New York, NY 10001<br />
              (123) 456-7890
            </p>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} My E-Commerce. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
