"use client";

import { useState } from "react";
import { generatePersonalizedItinerary, type GeneratePersonalizedItineraryInput } from "@/ai/flows/generate-personalized-itinerary";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarIcon, MapPin, Sparkles, Loader2, Music, Utensils, Globe, Mountain, Heart, Trophy, Palette, Moon } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const INTERESTS = [
  { id: 'Music', icon: Music, label: 'Music' },
  { id: 'Food & Dining', icon: Utensils, label: 'Food & Dining' },
  { id: 'Cultural', icon: Globe, label: 'Cultural' },
  { id: 'Adventure', icon: Mountain, label: 'Adventure' },
  { id: 'Wellness', icon: Heart, label: 'Wellness' },
  { id: 'Sports', icon: Trophy, label: 'Sports' },
  { id: 'Art & Theater', icon: Palette, label: 'Art & Theater' },
  { id: 'Nightlife', icon: Moon, label: 'Nightlife' },
];

export default function ItineraryPage() {
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<any[]>([]);
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<GeneratePersonalizedItineraryInput>({
    location: "Goa",
    startDate: "2024-12-20",
    endDate: "2024-12-22",
    interests: [],
    budget: "Mid-range"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.interests.length === 0) {
      toast({
        title: "Selection required",
        description: "Please select at least one interest.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const result = await generatePersonalizedItinerary(formData);
      setItinerary(result.itinerary);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate itinerary. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleInterest = (interest: any) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest] as any
    }));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-primary font-headline mb-4 flex items-center justify-center gap-2">
            <Sparkles className="w-8 h-8 text-accent animate-pulse" />
            AI Itinerary Builder
          </h1>
          <p className="text-muted-foreground text-lg">
            Create a personalized weekend plan tailored exactly to your interests and budget.
          </p>
        </div>

        <Card className="mb-12 border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-xl">Your Travel Preferences</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>Destination City</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      className="pl-10" 
                      value={formData.location} 
                      onChange={e => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      type="date" 
                      className="pl-10" 
                      value={formData.startDate}
                      onChange={e => setFormData({...formData, startDate: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      type="date" 
                      className="pl-10" 
                      value={formData.endDate}
                      onChange={e => setFormData({...formData, endDate: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Label>Choose Your Interests</Label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {INTERESTS.map((interest) => (
                    <div 
                      key={interest.id}
                      onClick={() => toggleInterest(interest.id)}
                      className={cn(
                        "flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all cursor-pointer",
                        formData.interests.includes(interest.id as any) 
                          ? "bg-primary text-white border-primary" 
                          : "bg-white border-muted hover:border-primary/50"
                      )}
                    >
                      <interest.icon className={cn("w-6 h-6 mb-2", formData.interests.includes(interest.id as any) ? "text-white" : "text-primary")} />
                      <span className="text-xs font-bold text-center">{interest.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center">
                <Button 
                  size="lg" 
                  disabled={loading} 
                  className="bg-accent text-white hover:bg-accent/90 px-12 rounded-full font-bold shadow-lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Crafting Your Plan...
                    </>
                  ) : (
                    "Generate My Itinerary"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {itinerary.length > 0 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-3xl font-bold text-primary text-center">Your Personalized Plan</h2>
            <div className="space-y-6">
              {itinerary.map((event, idx) => (
                <Card key={idx} className="overflow-hidden border-l-4 border-l-accent shadow-md">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-32 flex flex-col items-center justify-center bg-muted/30 rounded-lg p-4">
                        <span className="text-primary font-bold">{event.date}</span>
                        <span className="text-2xl font-bold text-accent">{event.time}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap justify-between items-start mb-2 gap-2">
                          <h3 className="text-2xl font-bold text-primary">{event.title}</h3>
                          <Badge variant="secondary" className="bg-primary/10 text-primary">{event.category}</Badge>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                          <MapPin className="w-4 h-4" /> {event.location}
                        </div>
                        <p className="text-muted-foreground leading-relaxed mb-4">{event.description}</p>
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-primary">Cost: {event.price}</span>
                          <Button variant="outline" size="sm">Add to Favorites</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex justify-center gap-4 py-8">
              <Button className="bg-primary text-white">Save Itinerary</Button>
              <Button variant="outline">Share Link</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}