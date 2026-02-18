
"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Star, Heart, Share2, ShieldCheck, MapPin, Calendar, Check, Bike as BikeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AIAssistant } from "@/components/shared/ai-assistant";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const BIKES = [
  {
    id: "1",
    name: "Summit E-Explorer",
    desc: "Robust mountain bike for rugged terrains with a powerful 750W motor and long-range battery. Perfect for trail climbing and off-road expeditions in high altitude areas.",
    terrain: "Mountain",
    size: "L",
    hourlyPrice: 150,
    dailyPrice: 1200,
    available: true,
    rating: 4.8,
    reviews: 42,
    image: PlaceHolderImages.find(img => img.id === "bike-1")?.imageUrl || "https://picsum.photos/seed/bike1/600/338",
    specs: {
      frame: "Aluminum Alloy 6061",
      gears: "Shimano 21-Speed",
      wheels: "27.5-inch All-Terrain",
      capacity: "120 kg",
      features: ["Front Suspension", "Mechanical Disc Brakes", "LED Headlight", "Rear Rack"]
    }
  },
  {
    id: "2",
    name: "City Glide Lite",
    desc: "Lightweight and efficient for city streets. Effortless commuting with a silent 250W hub motor. Features a foldable design for easy storage.",
    terrain: "City",
    size: "M",
    hourlyPrice: 100,
    dailyPrice: 800,
    available: true,
    rating: 4.5,
    reviews: 28,
    image: PlaceHolderImages.find(img => img.id === "bike-2")?.imageUrl || "https://picsum.photos/seed/bike2/600/338",
    specs: {
      frame: "High-Tensile Steel",
      gears: "Single-Speed Electric",
      wheels: "20-inch Compact",
      capacity: "100 kg",
      features: ["Fenders", "Built-in Lock", "Puncture-Resistant Tires", "Removable Battery"]
    }
  }
];

export default function BikeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const bike = BIKES.find(b => b.id === id) || BIKES[0];
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="container mx-auto px-4 py-6 pb-24">
      <Link href="/bikes" className="inline-flex items-center text-primary mb-6 hover:underline">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-xl border">
            <Image src={bike.image} alt={bike.name} fill className="object-cover" />
            <Badge className="absolute top-4 right-4 bg-white/90 text-primary border-none shadow-md backdrop-blur-sm">
              {bike.available ? "Ready to Rent" : "Coming Soon"}
            </Badge>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative w-24 aspect-square rounded-lg overflow-hidden flex-shrink-0 border cursor-pointer hover:border-primary transition-colors">
                <Image src={`https://picsum.photos/seed/bike${id}${i}/200/200`} alt="Bike angle" fill className="object-cover" />
              </div>
            ))}
          </div>

          <Tabs defaultValue="details" className="w-full">
            <TabsList className="w-full bg-white border">
              <TabsTrigger value="details" className="flex-1">Specifications</TabsTrigger>
              <TabsTrigger value="reviews" className="flex-1">Reviews ({bike.reviews})</TabsTrigger>
            </TabsList>
            <TabsContent value="details" className="p-4 bg-white rounded-xl border mt-4">
              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Frame</p>
                  <p className="text-sm font-medium">{bike.specs.frame}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Gears</p>
                  <p className="text-sm font-medium">{bike.specs.gears}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Wheels</p>
                  <p className="text-sm font-medium">{bike.specs.wheels}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Weight Cap</p>
                  <p className="text-sm font-medium">{bike.specs.capacity}</p>
                </div>
              </div>
              <div className="mt-6">
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-3">Key Features</p>
                <div className="flex flex-wrap gap-2">
                  {bike.specs.features.map(f => (
                    <Badge key={f} variant="secondary" className="bg-primary/5 text-primary border-primary/10">
                      <Check className="w-3 h-3 mr-1" /> {f}
                    </Badge>
                  ))}
                </div>
              </div>
            </TabsContent>
            <TabsContent value="reviews">
              <div className="space-y-4 mt-4">
                {[1, 2].map(i => (
                  <Card key={i} className="border-none shadow-sm bg-white">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-muted" />
                        <div>
                          <p className="text-sm font-bold">User {i}</p>
                          <div className="flex gap-0.5 text-accent">
                            <Star className="w-3 h-3 fill-current" />
                            <Star className="w-3 h-3 fill-current" />
                            <Star className="w-3 h-3 fill-current" />
                            <Star className="w-3 h-3 fill-current" />
                            <Star className="w-3 h-3 fill-current" />
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">"Great bike! Handled the hills in Manali like a pro. Battery lasted all day."</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          <AIAssistant 
            listingId={bike.id} 
            title={bike.name} 
            description={bike.desc + " Specifications: " + JSON.stringify(bike.specs)} 
          />
        </div>

        <div className="space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-primary font-headline mb-2">{bike.name}</h1>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-accent font-bold">
                  <Star className="w-4 h-4 fill-current" />
                  {bike.rating}
                </div>
                <span className="text-muted-foreground text-sm">({bike.reviews} reviews)</span>
                <Badge variant="outline">{bike.terrain}</Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="icon" 
                className={cn("rounded-full", isFavorite && "text-red-500")}
                onClick={() => setIsFavorite(!isFavorite)}
              >
                <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed">{bike.desc}</p>

          <div className="p-6 rounded-2xl bg-white border-2 border-primary/10 shadow-sm">
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-sm text-muted-foreground">Rental starting from</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-primary">₹{bike.dailyPrice}</span>
                  <span className="text-muted-foreground text-sm font-medium">/ day</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xl font-bold text-accent">₹{bike.hourlyPrice}</span>
                <span className="text-muted-foreground text-sm block">per hour</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-dashed">
                <Calendar className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-tight text-muted-foreground">Current Availability</p>
                  <p className="text-sm">Available starting today, Dec 14</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-dashed">
                <MapPin className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-tight text-muted-foreground">Pickup Location</p>
                  <p className="text-sm">Main Hub, Mall Road, Shimla</p>
                </div>
              </div>
            </div>

            <Button className="w-full bg-accent text-white mt-8 h-12 text-lg font-bold hover:bg-accent/90">
              Book This Ride
            </Button>
            
            <p className="text-[10px] text-center text-muted-foreground mt-4 flex items-center justify-center gap-1 uppercase tracking-widest font-bold">
              <ShieldCheck className="w-3 h-3" /> Secure Payment Guaranteed
            </p>
          </div>

          <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 space-y-4">
            <h3 className="font-bold flex items-center gap-2">
              <BikeIcon className="w-5 h-5 text-primary" /> Rental Policies
            </h3>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                Security deposit of ₹1,000 (fully refundable)
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                Valid Photo ID required at pickup
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                Helmet and basic repair kit included
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
