
import Link from "next/link";
import Image from "next/image";
import { Bike, Calendar, Leaf, Users, ChevronRight, Sparkles, Map } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const HERO_IMAGE = PlaceHolderImages.find(img => img.id === "hero-home") || {
  imageUrl: "https://picsum.photos/seed/explore/1200/600"
};

const categories = [
  {
    title: "Electric Bike Rentals",
    desc: "Eco-friendly rides for your adventure.",
    href: "/bikes",
    icon: Bike,
    color: "bg-green-100 text-green-700",
    image: PlaceHolderImages.find(img => img.id === "bike-1")?.imageUrl || "https://picsum.photos/seed/bike1/600/338"
  },
  {
    title: "Events Nearby",
    desc: "Discover local culture and excitement.",
    href: "/events",
    icon: Calendar,
    color: "bg-orange-100 text-orange-700",
    image: PlaceHolderImages.find(img => img.id === "event-1")?.imageUrl || "https://picsum.photos/seed/event1/600/338"
  },
  {
    title: "Yoga Retreats",
    desc: "Rejuvenate your mind and soul.",
    href: "/retreats",
    icon: Leaf,
    color: "bg-teal-100 text-teal-700",
    image: PlaceHolderImages.find(img => img.id === "retreat-1")?.imageUrl || "https://picsum.photos/seed/retreat1/800/450"
  },
  {
    title: "Group Trips",
    desc: "Explore the world with like-minded travelers.",
    href: "/trips",
    icon: Users,
    color: "bg-blue-100 text-blue-700",
    image: PlaceHolderImages.find(img => img.id === "trip-1")?.imageUrl || "https://picsum.photos/seed/trip1/600/338"
  }
];

export default function Home() {
  return (
    <div className="flex flex-col gap-12 pb-24 md:pb-12 bg-background">
      {/* Hero Section */}
      <section className="relative h-[650px] w-full flex items-center justify-center overflow-hidden">
        <Image
          src={HERO_IMAGE.imageUrl || "https://picsum.photos/seed/explore/1200/600"}
          alt="Adventure Background"
          fill
          className="object-cover brightness-[0.7] scale-105"
          priority
          data-ai-hint="nature exploration"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/90" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <Badge className="bg-accent text-white border-none px-4 py-1.5 rounded-full mb-6 animate-bounce shadow-xl shadow-accent/40 font-bold uppercase tracking-widest text-xs">
            The Future of Eco-Travel
          </Badge>
          <h1 className="font-headline text-5xl md:text-7xl font-bold mb-8 drop-shadow-2xl leading-tight">
            Explore the World, <br/><span className="text-accent italic">Differently.</span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 font-medium drop-shadow-md text-white/90 max-w-2xl mx-auto leading-relaxed">
            Wanderlust Explorer connects you with sustainable e-bike rentals, curated local events, and restorative wellness retreats.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold h-14 px-10 rounded-2xl text-lg shadow-xl shadow-accent/30" asChild>
              <Link href="/bikes">Rent a Bike</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md text-white border-white/40 hover:bg-white/20 h-14 px-10 rounded-2xl text-lg" asChild>
              <Link href="/itinerary">Plan My Weekend</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto px-4 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link key={cat.title} href={cat.href}>
              <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-500 border-none rounded-3xl bg-white shadow-xl">
                <div className="relative h-56 w-full overflow-hidden">
                  <Image 
                    src={cat.image || "https://picsum.photos/seed/placeholder/600/400"} 
                    alt={cat.title} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute top-4 left-4">
                    <div className={cn("p-3 rounded-2xl backdrop-blur-md border border-white/20 shadow-lg", cat.color)}>
                      <cat.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <p className="text-white font-bold">Discover {cat.title} <ChevronRight className="inline w-4 h-4 ml-1" /></p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors flex items-center justify-between">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cat.desc}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* AI Promo Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="bg-primary rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center">
          <div className="w-full lg:w-1/2 p-10 md:p-16 space-y-8">
             <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-1.5 rounded-full border border-white/20">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-xs font-bold uppercase tracking-widest">Powered by Gemini AI</span>
             </div>
             <h2 className="text-4xl md:text-5xl font-bold text-white font-headline leading-tight">
               Your Personal AI <br/>Travel Concierge
             </h2>
             <p className="text-lg text-white/80 leading-relaxed">
               Describe your ideal weekend, and our AI will craft a personalized itinerary including bikes, local events, and the best places to stay. No more endless searching.
             </p>
             <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold h-14 px-8 rounded-2xl" asChild>
               <Link href="/itinerary" className="flex items-center gap-2">
                 Build My Itinerary <Sparkles className="w-5 h-5" />
               </Link>
             </Button>
          </div>
          <div className="w-full lg:w-1/2 relative h-80 lg:h-[500px]">
             <Image 
                src="https://picsum.photos/seed/aipromo/800/800" 
                alt="AI Assistant Visualization" 
                fill 
                className="object-cover"
                data-ai-hint="modern interface"
             />
             <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Featured Teaser */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 relative">
            <div className="relative h-[450px] rounded-3xl overflow-hidden shadow-2xl z-10 border-8 border-white">
              <Image 
                src={PlaceHolderImages.find(img => img.id === "retreat-2")?.imageUrl || "https://picsum.photos/seed/retreat2/800/450"} 
                alt="Retreat Featured" 
                fill 
                className="object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-0" />
            <div className="absolute -top-8 -left-8 w-48 h-48 bg-primary/20 rounded-full blur-3xl -z-0" />
          </div>
          <div className="w-full md:w-1/2 space-y-8">
            <h2 className="font-headline text-5xl font-bold text-primary leading-tight">Escape to Serenity: Himalayan Silent Retreat</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Join our flagship 7-day yoga retreat in the heart of Rishikesh. Experience guided meditation, organic farm-to-table meals, and sunrise Vinyasa flows overlooking the Ganges.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <p className="text-3xl font-bold text-primary">12+</p>
                <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest">Weekly Sessions</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-primary">5.0</p>
                <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest">User Rating</p>
              </div>
            </div>
            <Button size="lg" className="bg-primary text-white h-14 px-10 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20" asChild>
              <Link href="/retreats/r1">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
