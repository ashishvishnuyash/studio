"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, Search, Wind, Droplets, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

export default function RetreatsPage() {
  const firestore = useFirestore();

  const retreatsQuery = useMemoFirebase(() => {
    return collection(firestore, "retreatCenters");
  }, [firestore]);

  const { data: retreats, isLoading } = useCollection(retreatsQuery);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline mb-4">Yoga Retreat Centers</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Find your perfect sanctuary for physical and mental rejuvenation across the most serene locations in India.
        </p>
      </div>

      <div className="relative max-w-2xl mx-auto mb-16">
        <div className="flex shadow-xl rounded-full overflow-hidden border bg-white p-2">
          <div className="flex-1 relative flex items-center px-4">
            <Search className="w-5 h-5 text-muted-foreground mr-3" />
            <Input 
              placeholder="Search by location, style, or center name..." 
              className="border-none shadow-none focus-visible:ring-0 text-lg"
            />
          </div>
          <Button className="rounded-full px-8 bg-accent text-white hover:bg-accent/90">Find Sanctuary</Button>
        </div>
        <div className="flex gap-2 justify-center mt-4">
          {["Rishikesh", "Goa", "Kerala", "Dharamshala"].map(tag => (
            <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-primary hover:text-white transition-colors">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 text-primary flex items-center gap-2">
          <Wind className="w-6 h-6" /> Trending Retreats
        </h2>
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {(retreats || []).map(retreat => (
              <Card key={retreat.id} className="overflow-hidden border-none shadow-lg group">
                <div className="flex flex-col md:flex-row h-full">
                  <div className="relative h-64 md:h-auto md:w-2/5 overflow-hidden">
                    <Image 
                      src={retreat.heroImageUrl || "https://picsum.photos/seed/retreat/600/450"} 
                      alt={retreat.name} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    {retreat.isCertified && (
                      <Badge className="absolute top-3 left-3 bg-primary text-white border-none shadow-md">Certified Center</Badge>
                    )}
                  </div>
                  <CardContent className="p-6 md:w-3/5 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                          <MapPin className="w-3 h-3" />
                          {retreat.locationName || "Serene Location"}
                        </div>
                        <div className="flex items-center gap-1 text-sm font-bold text-accent">
                          <Star className="w-4 h-4 fill-accent" />
                          {retreat.overallRating || "4.8"}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{retreat.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{retreat.tagline || retreat.description}</p>
                    </div>
                    <div className="flex justify-between items-end border-t pt-4">
                      <div>
                        <span className="text-xs text-muted-foreground block">Starting from</span>
                        <span className="text-xl font-bold text-primary">₹{(retreat.pricePerPerson || 20000).toLocaleString()}</span>
                      </div>
                      <Button asChild className="bg-primary text-white">
                        <Link href={`/retreats/${retreat.id}`}>View Programs</Link>
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
            {!isLoading && (retreats || []).length === 0 && (
              <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-dashed">
                <p className="text-muted-foreground">No retreat centers found at the moment.</p>
              </div>
            )}
          </div>
        )}
      </section>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
            <Droplets className="w-6 h-6" /> Featured Experiences
          </h2>
          <Button variant="ghost" className="text-accent">See All</Button>
        </div>
        <ScrollArea className="w-full">
          <div className="flex gap-6 pb-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="min-w-[280px] overflow-hidden group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image 
                    src={`https://picsum.photos/seed/retreat-featured-${i}/600/450`} 
                    alt="Retreat Mini" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                    data-ai-hint="yoga meditation"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                    <div>
                      <h4 className="text-white font-bold text-lg">Special Program {i}</h4>
                      <p className="text-white/80 text-xs">Explore Local Wellness</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </section>
    </div>
  );
}
