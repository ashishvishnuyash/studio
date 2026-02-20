
"use client";

import Link from "next/link";
import { Bike, Calendar, Leaf, Users, User, Map, BookOpen, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Bikes", href: "/bikes", icon: Bike },
  { label: "Events", href: "/events", icon: Calendar },
  { label: "Retreats", href: "/retreats", icon: Leaf },
  { label: "Trips", href: "/trips", icon: Users },
  { label: "Itinerary", href: "/itinerary", icon: Map },
  { label: "Blog", href: "/blog", icon: BookOpen },
  { label: "Contact", href: "/contact", icon: Mail },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg text-primary-foreground">
            <Map className="w-6 h-6" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-primary">
            Wanderlust Explorer
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary whitespace-nowrap",
                pathname.startsWith(item.href) ? "text-primary border-b-2 border-primary pb-1" : "text-muted-foreground"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/profile" className="bg-muted p-2 rounded-full hover:bg-secondary transition-colors">
            <User className="w-5 h-5 text-primary" />
          </Link>
        </div>
      </div>

      {/* Mobile Nav (Floating Bottom) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background border-t px-4 py-3 flex justify-between items-center shadow-[0_-2px_10px_rgba(0,0,0,0.05)] overflow-x-auto">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-1 text-[10px] font-medium transition-colors min-w-[50px]",
              pathname.startsWith(item.href) ? "text-primary" : "text-muted-foreground"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="whitespace-nowrap">{item.label}</span>
          </Link>
        ))}
      </nav>
    </header>
  );
}
