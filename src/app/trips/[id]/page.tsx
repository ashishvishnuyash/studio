"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Users, Clock, MapPin, BarChart, Calendar, Heart, Share2, CheckCircle2, AlertCircle, MessageCircle, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AIAssistant } from "@/components/shared/ai-assistant";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { cn } from "@/lib/utils";

export default function TripDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [isSaved, setIsSaved] = useState(false);
  const firestore = useFirestore();

  const tripDocRef = useMemoFirebase(() => {
    return doc(firestore, "trips", id);
  }, [firestore, id]);

  const { data: trip, isLoading } = useDoc(tripDocRef);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Trip not found</h2>
        <Button asChild variant="link" className="mt-4">
          <Link href="/trips">Back to trips</Link>
        </Button>
      </div>
    );
  }

  const spotsLeft = trip.maxCapacity - (trip.currentParticipants || 0);

  return (
    <div className="container mx-auto px-4 py-6 pb-24">
      <Link href="/trips" className="inline-flex items-center text-primary mb-6 hover:underline">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to trips
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="relative aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <Image src={trip.heroImageUrl || "https://picsum.photos/seed/trip/1200/600"} alt={trip.title} fill className="object-cover" />
            <div className="absolute top-6 left-6 flex flex-col gap-2">
               <Badge className="bg-accent text-white border-none shadow-lg px-4 py-1.5 rounded-full font-bold">
                 <Clock className="w-4 h-4 mr-2" /> {trip.durationDays} Days / {trip.durationNights} Nights
               </Badge>
            </div>
          </div>

          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold font-headline text-primary mb-2">{trip.title}</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 text-accent" />
                <span className="font-medium">{trip.destinationName}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="icon" 
                className={cn("rounded-full h-12 w-12", isSaved && "text-red-500")}
                onClick={() => setIsSaved(!isSaved)}
              >
                <Heart className={cn("w-6 h-6", isSaved && "fill-current")} />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full h-12 w-12">
                <Share2 className="w-6 h-6" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border shadow-sm">
              <Calendar className="w-5 h-5 text-primary mb-2" />
              <p className="text-xs text-muted-foreground uppercase font-bold">Departure</p>
              <p className="font-bold text-sm">{trip.departureDate ? new Date(trip.departureDate).toLocaleDateString() : "TBD"}</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border shadow-sm">
              <BarChart className="w-5 h-5 text-primary mb-2" />
              <p className="text-xs text-muted-foreground uppercase font-bold">Level</p>
              <p className="font-bold text-sm">{trip.difficultyLevel}</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border shadow-sm">
              <Users className="w-5 h-5 text-primary mb-2" />
              <p className="text-xs text-muted-foreground uppercase font-bold">Max Capacity</p>
              <p className="font-bold text-sm">{trip.maxCapacity} explorers</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border shadow-sm">
              <MessageCircle className="w-5 h-5 text-primary mb-2" />
              <p className="text-xs text-muted-foreground uppercase font-bold">Guide</p>
              <p className="font-bold text-sm">Certified Expert</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary">Overview</h3>
            <p className="text-muted-foreground leading-relaxed text-lg">{trip.description}</p>
          </div>

          <Tabs defaultValue="highlights" className="w-full">
            <TabsList className="w-full bg-white border h-14 p-1 rounded-2xl">
              <TabsTrigger value="highlights" className="flex-1 rounded-xl">Highlights</TabsTrigger>
              <TabsTrigger value="itinerary" className="flex-1 rounded-xl">Itinerary</TabsTrigger>
              <TabsTrigger value="included" className="flex-1 rounded-xl">Whats Included</TabsTrigger>
            </TabsList>

            <TabsContent value="highlights" className="mt-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(trip.highlights || []).map((h: string) => (
                  <div key={h} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-primary/5 shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                       <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-medium">{h}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="itinerary" className="mt-8">
              <p className="text-center py-10 text-muted-foreground bg-white rounded-xl border border-dashed">
                Connect with our AI assistant for a day-by-day detailed breakdown of this adventure.
              </p>
            </TabsContent>

            <TabsContent value="included" className="mt-8">
              <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-bold text-primary mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" /> What's Included
                    </h5>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li>Expert Trekking Guide</li>
                      <li>Standard Accommodation</li>
                      <li>Selected Meals</li>
                      <li>Group Permits</li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <AIAssistant 
            listingId={trip.id} 
            title={trip.title} 
            description={trip.description} 
          />
        </div>

        <div className="space-y-6">
          <Card className="sticky top-24 border-none shadow-2xl overflow-hidden rounded-3xl">
            <div className="bg-primary p-6 text-white">
              <p className="text-sm opacity-80 mb-1">Price per person</p>
              <h3 className="text-4xl font-bold">₹{trip.pricePerPerson}</h3>
            </div>
            <CardContent className="p-6 space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-primary">{trip.currentParticipants || 0} joined</span>
                  <span className="text-xs text-muted-foreground">Capacity: {trip.maxCapacity}</span>
                </div>
                <Progress value={((trip.currentParticipants || 0) / trip.maxCapacity) * 100} className="h-2 bg-muted" />
                {spotsLeft <= 3 && spotsLeft > 0 && (
                   <p className="text-[10px] text-red-500 font-bold mt-2 uppercase tracking-widest animate-pulse">
                     🔥 Only {spotsLeft} spots left!
                   </p>
                )}
              </div>

              <div className="space-y-3">
                 <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl">
                   <Users className="w-5 h-5 text-primary" />
                   <div className="text-sm">
                     <p className="font-bold">Group Trip</p>
                     <p className="text-muted-foreground text-xs">Small group experience</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl">
                   <Clock className="w-5 h-5 text-primary" />
                   <div className="text-sm">
                     <p className="font-bold">Next Departure</p>
                     <p className="text-muted-foreground text-xs">{trip.departureDate ? new Date(trip.departureDate).toLocaleDateString() : "TBD"}</p>
                   </div>
                 </div>
              </div>

              <Button className="w-full bg-accent text-white h-14 text-xl font-bold hover:bg-accent/90 rounded-2xl shadow-xl shadow-accent/20">
                Book My Spot
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
