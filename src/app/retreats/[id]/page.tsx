
"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Star, Heart, Share2, MapPin, Calendar, Check, Droplets, Wind, Coffee, Wifi, UserCheck, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AIAssistant } from "@/components/shared/ai-assistant";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const RETREATS = [
  {
    id: "r1",
    name: "Himalayan Silence Center",
    tagline: "Reconnect with your inner peace in the majestic mountains.",
    desc: "Located in the heart of Rishikesh, our center offers a sanctuary for those seeking silence and spiritual growth. Our programs are rooted in traditional Hatha yoga and Buddhist meditation techniques. Surrounded by lush forests and the sound of the Ganges, it's the perfect place to reset.",
    location: "Rishikesh, Uttarakhand",
    styles: ["Hatha", "Meditation", "Pranayama"],
    amenities: ["Organic Food", "No WiFi", "Yoga Hall", "Library", "Forest Trails"],
    startPrice: 25000,
    rating: 4.9,
    reviews: 124,
    certified: true,
    image: PlaceHolderImages.find(img => img.id === "retreat-1")?.imageUrl,
    programs: [
      { name: "7-Day Silent Meditation", price: 25000, duration: "7 Days" },
      { name: "14-Day Deep Immersion", price: 45000, duration: "14 Days" }
    ],
    schedule: [
      { time: "06:00 AM", activity: "Morning meditation" },
      { time: "07:30 AM", activity: "Pranayama session" },
      { time: "08:30 AM", activity: "Hatha Yoga flow" },
      { time: "10:00 AM", activity: "Organic Breakfast" }
    ]
  }
];

export default function RetreatDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const retreat = RETREATS.find(r => r.id === id) || RETREATS[0];
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className="container mx-auto px-4 py-6 pb-24">
      <Link href="/retreats" className="inline-flex items-center text-primary mb-6 hover:underline">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to centers
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="relative aspect-[21/9] rounded-2xl overflow-hidden shadow-xl">
            <Image src={retreat.image || ""} alt={retreat.name} fill className="object-cover" />
            <div className="absolute top-4 left-4">
              <Badge className="bg-primary text-white border-none shadow-lg">Featured Sanctuary</Badge>
            </div>
          </div>

          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold font-headline text-primary mb-2">{retreat.name}</h1>
              <p className="text-xl text-muted-foreground">{retreat.tagline}</p>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="icon" 
                className={cn("rounded-full h-12 w-12", isWishlisted && "text-red-500")}
                onClick={() => setIsWishlisted(!isWishlisted)}
              >
                <Heart className={cn("w-6 h-6", isWishlisted && "fill-current")} />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full h-12 w-12">
                <Share2 className="w-6 h-6" />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
             <div className="flex items-center gap-1.5 bg-muted/50 px-3 py-1.5 rounded-full text-sm font-medium">
               <MapPin className="w-4 h-4 text-primary" /> {retreat.location}
             </div>
             <div className="flex items-center gap-1.5 bg-muted/50 px-3 py-1.5 rounded-full text-sm font-medium">
               <Star className="w-4 h-4 text-accent fill-accent" /> {retreat.rating} ({retreat.reviews} reviews)
             </div>
             {retreat.certified && (
               <div className="flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium border border-green-100">
                 <UserCheck className="w-4 h-4" /> Yoga Alliance Certified
               </div>
             )}
          </div>

          <div className="prose prose-slate max-w-none">
            <h3 className="text-2xl font-bold text-primary mb-4">About the Sanctuary</h3>
            <p className="text-muted-foreground leading-relaxed text-lg">{retreat.desc}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {retreat.amenities.map(a => (
              <div key={a} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-primary/10 shadow-sm">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">{a}</span>
              </div>
            ))}
          </div>

          <Tabs defaultValue="programs" className="w-full">
            <TabsList className="w-full bg-white border h-12 p-1">
              <TabsTrigger value="programs" className="flex-1 rounded-lg">Programs</TabsTrigger>
              <TabsTrigger value="schedule" className="flex-1 rounded-lg">Sample Schedule</TabsTrigger>
              <TabsTrigger value="faq" className="flex-1 rounded-lg">FAQs</TabsTrigger>
            </TabsList>
            
            <TabsContent value="programs" className="mt-6 space-y-4">
              {retreat.programs.map(p => (
                <Card key={p.name} className="overflow-hidden border-primary/10 hover:border-primary/30 transition-colors">
                  <div className="flex flex-col sm:flex-row">
                    <div className="sm:w-1/3 bg-muted relative aspect-video sm:aspect-auto">
                      <Image src={`https://picsum.photos/seed/${p.name}/400/300`} alt={p.name} fill className="object-cover" />
                    </div>
                    <CardContent className="flex-1 p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-primary">{p.name}</h4>
                          <span className="text-sm text-muted-foreground">{p.duration} Course</span>
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-bold text-primary">₹{p.price.toLocaleString()}</span>
                          <span className="text-xs text-muted-foreground block">all-inclusive</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-6">Traditional teachings focused on {retreat.styles.join(", ")}. Includes accommodation and satvik meals.</p>
                      <Button className="w-full bg-primary text-white">Select Program</Button>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="schedule" className="mt-6">
              <Card className="border-none shadow-md overflow-hidden">
                <div className="bg-primary text-white p-4">
                  <h4 className="font-bold">Typical Daily Routine</h4>
                </div>
                <CardContent className="p-0">
                  <div className="divide-y">
                    {retreat.schedule.map((s, idx) => (
                      <div key={idx} className="flex items-center p-4 hover:bg-muted/30 transition-colors">
                        <div className="w-24 font-bold text-accent">{s.time}</div>
                        <div className="font-medium text-primary">{s.activity}</div>
                      </div>
                    ))}
                    <div className="p-4 text-sm text-muted-foreground italic bg-muted/20">
                      * Schedule is subject to minor changes based on teacher availability and weather.
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="faq" className="mt-6">
              <Accordion type="single" collapsible className="w-full space-y-2">
                <AccordionItem value="item-1" className="border px-4 rounded-xl bg-white">
                  <AccordionTrigger className="hover:no-underline py-4">What should I bring?</AccordionTrigger>
                  <AccordionContent className="pb-4 text-muted-foreground">
                    Comfortable yoga clothes, a reusable water bottle, personal toiletries, and an open mind. We provide mats and props.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border px-4 rounded-xl bg-white">
                  <AccordionTrigger className="hover:no-underline py-4">Are beginners welcome?</AccordionTrigger>
                  <AccordionContent className="pb-4 text-muted-foreground">
                    Absolutely! Our instructors are trained to handle students of all levels, and we offer modifications for every pose.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-24 border-primary/20 shadow-xl overflow-hidden">
            <CardHeader className="bg-primary text-white">
              <CardTitle className="text-lg">Reserve Your Spot</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Starting from</span>
                  <span className="font-bold text-primary text-lg">₹{retreat.startPrice.toLocaleString()}</span>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div className="text-sm">
                    <p className="font-bold">Next batch available</p>
                    <p className="text-muted-foreground">Dec 24 - Dec 30, 2024</p>
                  </div>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg flex items-center gap-3 border border-orange-100">
                  <Shield className="w-5 h-5 text-accent" />
                  <div className="text-sm">
                    <p className="font-bold text-accent">Partial Pay Available</p>
                    <p className="text-muted-foreground">Book with 30% deposit now</p>
                  </div>
                </div>
              </div>

              <Button className="w-full bg-accent text-white h-12 text-lg font-bold hover:bg-accent/90 mb-4 shadow-lg shadow-accent/20">
                Proceed to Booking
              </Button>
              
              <p className="text-center text-xs text-muted-foreground">
                By booking, you agree to our 14-day cancellation policy.
              </p>
            </CardContent>
          </Card>

          <AIAssistant 
            listingId={retreat.id} 
            title={retreat.name} 
            description={retreat.desc + " Style: " + retreat.styles.join(",") + " Amenities: " + retreat.amenities.join(",")} 
          />
        </div>
      </div>
    </div>
  );
}
