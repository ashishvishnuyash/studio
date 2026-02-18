"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Filter, Search, Star, Bike as BikeIcon, Zap, MapPin, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useCollection, useMemoFirebase, useFirestore } from "@/firebase";
import { collection } from "firebase/firestore";

export default function BikesPage() {
  const [search, setSearch] = useState("");
  const [terrain, setTerrain] = useState("all");
  const firestore = useFirestore();

  const bikesQuery = useMemoFirebase(() => {
    return collection(firestore, "bikes");
  }, [firestore]);

  const { data: bikes, isLoading } = useCollection(bikesQuery);

  const filteredBikes = (bikes || []).filter(bike => {
    const matchesSearch = (bike.name || "").toLowerCase().includes(search.toLowerCase());
    const matchesTerrain = terrain === "all" || bike.terrainType === terrain;
    return matchesSearch && matchesTerrain;
  });

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-bold text-primary font-headline flex items-center gap-3">
            <Zap className="text-accent animate-pulse" /> Electric Bike Rentals
          </h1>
          <p className="text-muted-foreground text-lg">Eco-friendly premium rides for your next adventure</p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Search by model or brand..." 
              className="pl-12 h-12 bg-white rounded-xl shadow-sm border-primary/10" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="h-12 w-12 bg-white rounded-xl shadow-sm border-primary/10">
                <Filter className="w-5 h-5 text-primary" />
              </Button>
            </SheetTrigger>
            <SheetContent className="sm:max-w-md">
              <SheetHeader className="mb-8">
                <SheetTitle className="text-2xl font-headline text-primary">Filter Bikes</SheetTitle>
              </SheetHeader>
              <div className="space-y-10">
                <div className="space-y-4">
                  <h3 className="font-bold flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> Terrain Type
                  </h3>
                  <Select onValueChange={setTerrain} defaultValue={terrain}>
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue placeholder="Select terrain" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Terrains</SelectItem>
                      <SelectItem value="Mountain">Mountain</SelectItem>
                      <SelectItem value="Road">Road</SelectItem>
                      <SelectItem value="Hybrid">Hybrid</SelectItem>
                      <SelectItem value="City">City</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold">Price Range (Daily)</h3>
                  <Slider defaultValue={[1000]} max={2000} step={100} />
                  <div className="flex justify-between text-sm font-bold text-primary">
                    <span>₹0</span>
                    <span>₹2000+</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold">Bike Size</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {['S', 'M', 'L', 'XL'].map(size => (
                      <Button key={size} variant="outline" className="h-12 rounded-xl hover:bg-primary hover:text-white">{size}</Button>
                    ))}
                  </div>
                </div>

                <Button className="w-full bg-primary text-white h-12 rounded-xl text-lg font-bold shadow-lg shadow-primary/20">Apply Filters</Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBikes.map(bike => (
            <Link key={bike.id} href={`/bikes/${bike.id}`}>
              <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-300 border-none shadow-md bg-white rounded-3xl h-full flex flex-col">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image 
                    src={bike.mainImageUrl || "https://picsum.photos/seed/bike/600/338"} 
                    alt={bike.name} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <Badge 
                    className={cn(
                      "absolute top-4 right-4 text-white border-none shadow-lg px-3 py-1 font-bold",
                      bike.availabilityStatus === "available" ? "bg-green-500" : "bg-red-500"
                    )}
                  >
                    {bike.availabilityStatus === "available" ? "Available" : "Booked"}
                  </Badge>
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-white/90 backdrop-blur-md text-primary border-none shadow-md font-bold px-3 py-1">
                      {bike.terrainType}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6 flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-2xl group-hover:text-primary transition-colors">{bike.name}</h3>
                    <div className="flex items-center gap-1.5 text-accent font-bold bg-accent/5 px-2 py-1 rounded-lg">
                      <Star className="w-4 h-4 fill-current" />
                      {bike.rating || "4.5"}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-2 leading-relaxed">{bike.description}</p>
                  
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1">Daily rate</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-primary">₹{bike.dailyPrice}</span>
                        <span className="text-muted-foreground text-xs font-medium">/ day</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1">Hourly</p>
                      <span className="text-lg font-bold text-accent">₹{bike.hourlyPrice}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button className="w-full bg-primary/5 text-primary border-primary/20 hover:bg-primary hover:text-white transition-all h-12 rounded-2xl font-bold" disabled={bike.availabilityStatus !== "available"}>
                    {bike.availabilityStatus === "available" ? "View Details & Book" : "Notify When Available"}
                  </Button>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {!isLoading && filteredBikes.length === 0 && (
        <div className="text-center py-32 bg-white rounded-3xl border-2 border-dashed border-primary/20 shadow-inner mt-8">
          <BikeIcon className="w-20 h-20 text-muted-foreground/30 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-primary mb-2">No bikes matching your search</h2>
          <p className="text-muted-foreground max-w-sm mx-auto">Try adjusting your filters or try searching for something broader like 'mountain' or 'city'.</p>
          <Button variant="link" className="mt-4 text-accent font-bold text-lg" onClick={() => { setSearch(""); setTerrain("all"); }}>Clear all filters</Button>
        </div>
      )}
    </div>
  );
}
