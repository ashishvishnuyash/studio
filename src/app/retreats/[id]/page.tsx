"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Star, Heart, Share2, MapPin, Calendar, Check, UserCheck, Shield, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AIAssistant } from "@/components/shared/ai-assistant";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { cn } from "@/lib/utils";

export default function RetreatDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const firestore = useFirestore();

  const retreatDocRef = useMemoFirebase(() => {
    return doc(firestore, "retreatCenters", id);
  }, [firestore, id]);

  const { data: retreat, isLoading } = useDoc(retreatDocRef);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!retreat) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Sanctuary not found</h2>
        <Button asChild variant="link" className="mt-4">
          <Link href="/retreats">Back to centers</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 pb-24">
      <Link href="/retreats" className="inline-flex items-center text-primary mb-6 hover:underline">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to centers
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="relative aspect-[21/9] rounded-2xl overflow-hidden shadow-xl">
            <Image src={retreat.heroImageUrl || "https://picsum.photos/seed/retreat/1200/600"} alt={retreat.name} fill className="object-cover" />
            <div className="absolute top-4 left-4">
              <Badge className="bg-primary text-white border-none shadow-lg">Featured Sanctuary</Badge>
            </div>
          </div>

          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold font-headline text-primary mb-2">{retreat.name}</h1>
              <p className="text-xl text-muted-foreground">{retreat.tagline || "Your path to rejuvenation"}</p>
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
               <MapPin className="w-4 h-4 text-primary" /> {retreat.locationName || "Serene Setting"}
             </div>
             <div className="flex items-center gap-1.5 bg-muted/50 px-3 py-1.5 rounded-full text-sm font-medium">
               <Star className="w-4 h-4 text-accent fill-accent" /> {retreat.overallRating || "4.9"} ({retreat.reviewCount || 0} reviews)
             </div>
             {retreat.isCertified && (
               <div className="flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium border border-green-100">
                 <UserCheck className="w-4 h-4" /> Yoga Alliance Certified
               </div>
             )}
          </div>

          <div className="prose prose-slate max-w-none">
            <h3 className="text-2xl font-bold text-primary mb-4">About the Sanctuary</h3>
            <p className="text-muted-foreground leading-relaxed text-lg">{retreat.description}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {(retreat.amenityNames || ["Organic Food", "Yoga Hall", "Garden", "Library"]).map((a: string) => (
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
              <p className="text-center py-10 text-muted-foreground bg-white rounded-xl border border-dashed">
                Connect with our AI assistant for real-time program availability and pricing.
              </p>
            </TabsContent>

            <TabsContent value="schedule" className="mt-6">
              <Card className="border-none shadow-md overflow-hidden">
                <div className="bg-primary text-white p-4">
                  <h4 className="font-bold">Typical Daily Routine</h4>
                </div>
                <CardContent className="p-0">
                  <div className="divide-y">
                    {[
                      { time: "06:00 AM", activity: "Morning meditation" },
                      { time: "07:30 AM", activity: "Yoga session" },
                      { time: "09:00 AM", activity: "Organic Breakfast" },
                      { time: "11:00 AM", activity: "Workshops / Philosophy" }
                    ].map((s, idx) => (
                      <div key={idx} className="flex items-center p-4 hover:bg-muted/30 transition-colors">
                        <div className="w-24 font-bold text-accent">{s.time}</div>
                        <div className="font-medium text-primary">{s.activity}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="faq" className="mt-6">
              <Accordion type="single" collapsible className="w-full space-y-2">
                <AccordionItem value="item-1" className="border px-4 rounded-xl bg-white">
                  <AccordionTrigger className="hover:no-underline py-4">What should I bring?</AccordionTrigger>
                  <AccordionContent className="pb-4 text-muted-foreground">
                    Comfortable yoga clothes, a reusable water bottle, personal toiletries, and an open mind.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border px-4 rounded-xl bg-white">
                  <AccordionTrigger className="hover:no-underline py-4">Are beginners welcome?</AccordionTrigger>
                  <AccordionContent className="pb-4 text-muted-foreground">
                    Absolutely! Our instructors are trained to handle students of all levels.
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
                  <span className="font-bold text-primary text-lg">₹{(retreat.pricePerPerson || 25000).toLocaleString()}</span>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div className="text-sm">
                    <p className="font-bold">Next batch available</p>
                    <p className="text-muted-foreground">Check calendar for dates</p>
                  </div>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg flex items-center gap-3 border border-orange-100">
                  <Shield className="w-5 h-5 text-accent" />
                  <div className="text-sm">
                    <p className="font-bold text-accent">Partial Pay Available</p>
                    <p className="text-muted-foreground">Book with deposit now</p>
                  </div>
                </div>
              </div>

              <Button className="w-full bg-accent text-white h-12 text-lg font-bold hover:bg-accent/90 mb-4 shadow-lg shadow-accent/20">
                Proceed to Booking
              </Button>
              
              <p className="text-center text-xs text-muted-foreground">
                By booking, you agree to our policies.
              </p>
            </CardContent>
          </Card>

          <AIAssistant 
            listingId={retreat.id} 
            title={retreat.name} 
            description={retreat.description} 
          />
        </div>
      </div>
    </div>
  );
}
