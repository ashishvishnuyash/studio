"use client";

import Image from "next/image";
import Link from "next/link";
import { Users, Clock, MapPin, BarChart, TrendingUp, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { cn } from "@/lib/utils";

export default function TripsPage() {
  const firestore = useFirestore();

  const tripsQuery = useMemoFirebase(() => {
    return collection(firestore, "trips");
  }, [firestore]);

  const { data: trips, isLoading } = useCollection(tripsQuery);

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12 bg-primary rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <Badge className="bg-accent text-white border-none mb-4 px-3 py-1">New Release</Badge>
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-6">Group Travel Redefined</h1>
          <p className="text-lg opacity-90 mb-8 leading-relaxed">
            Stop waiting for your friends to plan. Join a group of like-minded explorers and discover hidden gems across the country.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">View Upcoming Trips</Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">Start Your Own</Button>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 hidden lg:block">
          <Users className="w-full h-full p-12" />
        </div>
      </section>

      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-primary">Discover Weekend Trips</h2>
          <p className="text-muted-foreground">Expert-led journeys for small groups</p>
        </div>
        <div className="flex gap-2">
          {["All", "Mountains", "Beach", "Cultural"].map(filter => (
            <Button key={filter} variant={filter === "All" ? "default" : "outline"} size="sm" className="rounded-full">
              {filter}
            </Button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {(trips || []).map(trip => (
            <Card key={trip.id} className="overflow-hidden border-none shadow-xl hover:-translate-y-1 transition-transform duration-300 flex flex-col h-full">
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={trip.heroImageUrl || "https://picsum.photos/seed/trip/600/400"} 
                  alt={trip.title} 
                  fill 
                  className="object-cover" 
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <Badge className="bg-white/90 backdrop-blur-md text-primary font-bold shadow-sm">
                    <Clock className="w-3 h-3 mr-1" /> {trip.durationDays} Days
                  </Badge>
                  <Badge className={cn(
                    "shadow-sm",
                    trip.difficultyLevel === "Easy" ? "bg-green-100 text-green-700" : 
                    trip.difficultyLevel === "Moderate" ? "bg-orange-100 text-orange-700" : "bg-red-100 text-red-700"
                  )}>
                    <BarChart className="w-3 h-3 mr-1" /> {trip.difficultyLevel}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-1">{trip.title}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" /> {trip.destinationName}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-muted-foreground block">From</span>
                    <span className="text-2xl font-bold text-primary">₹{trip.pricePerPerson}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-muted-foreground">Group Filling Up</span>
                      <span className="text-primary">{trip.currentParticipants || 0}/{trip.maxCapacity} joined</span>
                    </div>
                    <Progress value={((trip.currentParticipants || 0) / trip.maxCapacity) * 100} className="h-1.5 bg-muted" />
                    {trip.maxCapacity - (trip.currentParticipants || 0) <= 3 && (
                      <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-wider flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> Only {trip.maxCapacity - (trip.currentParticipants || 0)} spots left!
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {(trip.highlights || []).slice(0, 3).map((h: string, i: number) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {h}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex gap-3">
                  <Button asChild className="flex-1 bg-primary text-white hover:bg-primary/90">
                    <Link href={`/trips/${trip.id}`}>View Itinerary</Link>
                  </Button>
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">Book Now</Button>
                </div>
              </CardContent>
            </Card>
          ))}
          {!isLoading && (trips || []).length === 0 && (
            <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-dashed">
              <p className="text-muted-foreground">No upcoming trips available at the moment.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
