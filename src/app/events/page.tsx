"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, MapPin, Calendar as CalendarIcon, Filter, Heart, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

const CATEGORIES = [
  { name: "Music", color: "bg-purple-500" },
  { name: "Food & Dining", color: "bg-orange-500" },
  { name: "Cultural", color: "bg-blue-500" },
  { name: "Adventure", color: "bg-green-500" },
  { name: "Wellness", color: "bg-pink-500" },
  { name: "Sports", color: "bg-red-500" },
  { name: "Art & Theater", color: "bg-yellow-500" },
  { name: "Nightlife", color: "bg-indigo-900" },
];

export default function EventsPage() {
  const firestore = useFirestore();

  const eventsQuery = useMemoFirebase(() => {
    return collection(firestore, "events");
  }, [firestore]);

  const { data: events, isLoading } = useCollection(eventsQuery);

  const sections = ["Happening Today", "This Weekend", "Upcoming Events", "Popular Near You"];

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col gap-10">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">Events Nearby</h1>
          <p className="text-muted-foreground">Discover local culture and activities</p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search events, venues..." className="pl-10" />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <ScrollArea className="w-full whitespace-nowrap -mx-4 px-4">
        <div className="flex gap-4 pb-4">
          {CATEGORIES.map(cat => (
            <div key={cat.name} className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border cursor-pointer hover:bg-muted transition-colors">
              <div className={cn("w-3 h-3 rounded-full", cat.color)} />
              <span className="text-sm font-medium">{cat.name}</span>
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      ) : (
        sections.map((section) => (
          <section key={section}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-primary">{section}</h2>
              <Button variant="ghost" size="sm" className="text-accent">View All</Button>
            </div>
            
            <ScrollArea className="w-full">
              <div className="flex gap-6 pb-6">
                {(events || []).map((event) => (
                  <Card key={event.id} className="min-w-[280px] md:min-w-[340px] overflow-hidden border-none shadow-md group">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image 
                        src={event.heroImageUrl || "https://picsum.photos/seed/event/600/338"} 
                        alt={event.title} 
                        fill 
                        className="object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      <div className="absolute top-3 right-3">
                        <Button size="icon" variant="secondary" className="rounded-full bg-white/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                          <Heart className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                      <Badge className={cn(
                        "absolute top-3 left-3 text-white border-none",
                        CATEGORIES.find(c => c.name === event.category)?.color || "bg-primary"
                      )}>
                        {event.category || "General"}
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-lg mb-2 line-clamp-1">{event.title}</h3>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <CalendarIcon className="w-4 h-4 text-primary" />
                          {event.startDate ? new Date(event.startDate).toLocaleDateString() : "Date TBD"}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="truncate">{event.venueName || "Location TBD"}</span>
                        </div>
                      </div>
                      <div className="mt-4 flex justify-between items-center">
                        <span className={cn(
                          "font-bold text-lg",
                          event.isFree ? "text-green-600" : "text-primary"
                        )}>
                          {event.isFree ? "Free" : `₹${event.price}`}
                        </span>
                        <Button size="sm" className="bg-accent text-white">Interested</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {(events || []).length === 0 && (
                  <div className="flex flex-col items-center justify-center w-full py-10 bg-white rounded-xl border border-dashed">
                    <p className="text-muted-foreground">No events found in this category.</p>
                  </div>
                )}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </section>
        ))
      )}
    </div>
  );
}
