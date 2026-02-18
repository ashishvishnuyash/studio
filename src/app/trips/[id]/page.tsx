
"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Users, Clock, MapPin, BarChart, Calendar, Heart, Share2, CheckCircle2, AlertCircle, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AIAssistant } from "@/components/shared/ai-assistant";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TRIPS = [
  {
    id: "t1",
    title: "Triund Trek Weekend",
    desc: "A perfect weekend getaway to the Dhauladhar range. We'll hike from Mcleodganj to Triund, camp overnight under the starry sky, and witness a breathtaking Himalayan sunrise. This trip is designed for beginner to intermediate hikers who want to experience the magic of the mountains.",
    destination: "Dharamshala, Himachal Pradesh",
    duration: "2 Days / 1 Night",
    date: "Dec 20-21, 2024",
    currentParticipants: 12,
    maxCapacity: 15,
    price: 4500,
    difficulty: "Moderate",
    highlights: ["Camping under stars", "Mountain sunrise", "Local cafe culture", "Waterfall visit"],
    included: ["Expert Trekking Guide", "Camping Gear (Tents, Bags)", "All Meals", "Forest Permissions"],
    image: PlaceHolderImages.find(img => img.id === "trip-1")?.imageUrl,
    itinerary: [
      { day: "Day 1", events: ["Meeting at Mcleodganj Main Square", "Begin trek to Triund", "Lunch at Magic View Cafe", "Camp setup and Dinner"] },
      { day: "Day 2", events: ["Sunrise meditation", "Breakfast at campsite", "Descent to Mcleodganj", "Visit to Bhagsu Falls"] }
    ]
  }
];

export default function TripDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const trip = TRIPS.find(t => t.id === id) || TRIPS[0];
  const [isSaved, setIsSaved] = useState(false);

  const spotsLeft = trip.maxCapacity - trip.currentParticipants;

  return (
    <div className="container mx-auto px-4 py-6 pb-24">
      <Link href="/trips" className="inline-flex items-center text-primary mb-6 hover:underline">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to trips
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="relative aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <Image src={trip.image || ""} alt={trip.title} fill className="object-cover" />
            <div className="absolute top-6 left-6 flex flex-col gap-2">
               <Badge className="bg-accent text-white border-none shadow-lg px-4 py-1.5 rounded-full font-bold">
                 <Clock className="w-4 h-4 mr-2" /> {trip.duration}
               </Badge>
            </div>
          </div>

          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold font-headline text-primary mb-2">{trip.title}</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 text-accent" />
                <span className="font-medium">{trip.destination}</span>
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
              <p className="text-xs text-muted-foreground uppercase font-bold">Start Date</p>
              <p className="font-bold text-sm">Dec 20, 2024</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border shadow-sm">
              <BarChart className="w-5 h-5 text-primary mb-2" />
              <p className="text-xs text-muted-foreground uppercase font-bold">Level</p>
              <p className="font-bold text-sm">{trip.difficulty}</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border shadow-sm">
              <Users className="w-5 h-5 text-primary mb-2" />
              <p className="text-xs text-muted-foreground uppercase font-bold">Group Size</p>
              <p className="font-bold text-sm">Max {trip.maxCapacity} people</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border shadow-sm">
              <MessageCircle className="w-5 h-5 text-primary mb-2" />
              <p className="text-xs text-muted-foreground uppercase font-bold">Guide</p>
              <p className="font-bold text-sm">Rahul K.</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary">Overview</h3>
            <p className="text-muted-foreground leading-relaxed text-lg">{trip.desc}</p>
          </div>

          <Tabs defaultValue="itinerary" className="w-full">
            <TabsList className="w-full bg-white border h-14 p-1 rounded-2xl">
              <TabsTrigger value="itinerary" className="flex-1 rounded-xl">Itinerary</TabsTrigger>
              <TabsTrigger value="highlights" className="flex-1 rounded-xl">Highlights</TabsTrigger>
              <TabsTrigger value="whats-included" className="flex-1 rounded-xl">Included</TabsTrigger>
            </TabsList>

            <TabsContent value="itinerary" className="mt-8 space-y-6">
              {trip.itinerary.map((day, idx) => (
                <div key={idx} className="relative pl-8 border-l-2 border-dashed border-primary/30 space-y-4">
                  <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[10px] text-white font-bold">
                    {idx + 1}
                  </div>
                  <h4 className="text-xl font-bold text-primary">{day.day}</h4>
                  <div className="grid gap-3">
                    {day.events.map((ev, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl border-none shadow-sm group hover:shadow-md transition-shadow">
                        <ArrowRight className="w-4 h-4 text-accent" />
                        <span className="text-sm font-medium">{ev}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="highlights" className="mt-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {trip.highlights.map(h => (
                  <div key={h} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-primary/5 shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                       <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-medium">{h}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="whats-included" className="mt-8">
              <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-bold text-primary mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" /> What's Included
                    </h5>
                    <ul className="space-y-3">
                      {trip.included.map(i => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                          {i}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="opacity-70">
                    <h5 className="font-bold text-muted-foreground mb-4 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-400" /> What's Not Included
                    </h5>
                    <ul className="space-y-3">
                      <li className="text-sm text-muted-foreground">Personal expenses</li>
                      <li className="text-sm text-muted-foreground">Insurance</li>
                      <li className="text-sm text-muted-foreground">Tips for guide</li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <AIAssistant 
            listingId={trip.id} 
            title={trip.title} 
            description={trip.desc + " Destination: " + trip.destination + " Highlights: " + trip.highlights.join(", ")} 
          />
        </div>

        <div className="space-y-6">
          <Card className="sticky top-24 border-none shadow-2xl overflow-hidden rounded-3xl">
            <div className="bg-primary p-6 text-white">
              <p className="text-sm opacity-80 mb-1">Price per person</p>
              <h3 className="text-4xl font-bold">₹{trip.price}</h3>
            </div>
            <CardContent className="p-6 space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-primary">{trip.currentParticipants} joined</span>
                  <span className="text-xs text-muted-foreground">Capacity: {trip.maxCapacity}</span>
                </div>
                <Progress value={(trip.currentParticipants / trip.maxCapacity) * 100} className="h-2 bg-muted" />
                {spotsLeft <= 3 && (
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
                     <p className="text-muted-foreground text-xs">{trip.date}</p>
                   </div>
                 </div>
              </div>

              <Button className="w-full bg-accent text-white h-14 text-xl font-bold hover:bg-accent/90 rounded-2xl shadow-xl shadow-accent/20">
                Book My Spot
              </Button>

              <div className="text-center">
                 <Button variant="link" className="text-primary font-bold">Questions? Contact Guide</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/10 shadow-md rounded-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Packing Checklist</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {["Trekking shoes", "Warm clothes", "Headlamp", "Sunscreen", "Small backpack"].map(i => (
                <div key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-4 h-4 rounded border border-primary/30" />
                  {i}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
