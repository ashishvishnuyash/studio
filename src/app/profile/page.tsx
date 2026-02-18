
"use client";

import Image from "next/image";
import { User, Mail, Phone, ShieldCheck, MapPin, History, Heart, Settings, Camera, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - User Info */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="text-center overflow-hidden border-none shadow-xl">
            <div className="h-32 bg-primary" />
            <div className="px-6 pb-8 -mt-16">
              <div className="relative inline-block mb-4">
                <Avatar className="w-32 h-32 border-4 border-white shadow-xl">
                  <AvatarImage src="https://picsum.photos/seed/user1/200/200" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <Button size="icon" className="absolute bottom-0 right-0 rounded-full bg-accent text-white w-10 h-10 border-4 border-white">
                  <Camera className="w-4 h-4" />
                </Button>
              </div>
              <h1 className="text-2xl font-bold">John Doe</h1>
              <p className="text-muted-foreground mb-4">Adventurer & Yoga Enthusiast</p>
              <div className="flex justify-center gap-2 mb-6">
                <Badge variant="secondary" className="bg-green-100 text-green-700">Verified Identity</Badge>
                <Badge variant="secondary" className="bg-orange-100 text-orange-700">Elite Explorer</Badge>
              </div>
              <div className="space-y-3 text-left border-t pt-6">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-primary" />
                  john.doe@example.com
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-primary" />
                  +91 98765 43210
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-primary" />
                  Bangalore, Karnataka
                </div>
              </div>
            </div>
          </Card>

          <Card className="border-none shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Account Actions</CardTitle>
            </CardHeader>
            <CardContent className="p-2">
              <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-muted py-6">
                <ShieldCheck className="w-5 h-5 text-primary" />
                Security & Verification
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-muted py-6">
                <Settings className="w-5 h-5 text-primary" />
                Notification Settings
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:text-red-600 hover:bg-red-50 py-6">
                <LogOut className="w-5 h-5" />
                Sign Out
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Tabs & Management */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="active" className="w-full">
            <TabsList className="w-full justify-start h-14 bg-white shadow-sm border p-1 rounded-xl mb-6">
              <TabsTrigger value="active" className="flex-1 md:flex-none data-[state=active]:bg-primary data-[state=active]:text-white px-8 rounded-lg h-full font-bold">
                Active Bookings
              </TabsTrigger>
              <TabsTrigger value="past" className="flex-1 md:flex-none data-[state=active]:bg-primary data-[state=active]:text-white px-8 rounded-lg h-full font-bold">
                Past Experiences
              </TabsTrigger>
              <TabsTrigger value="favorites" className="flex-1 md:flex-none data-[state=active]:bg-primary data-[state=active]:text-white px-8 rounded-lg h-full font-bold">
                Wishlist
              </TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-6">
              <Card className="border-none shadow-md overflow-hidden">
                <div className="bg-green-50 px-4 py-2 border-b flex justify-between items-center">
                  <span className="text-xs font-bold text-green-700 uppercase tracking-widest">Upcoming Bike Rental</span>
                  <Badge className="bg-green-500 text-white border-none">Confirmed</Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex gap-6 items-center">
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-muted">
                      <Image src="https://picsum.photos/seed/bike1/200/200" alt="Bike" fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold">Summit E-Explorer</h3>
                      <p className="text-sm text-muted-foreground mb-2">Dec 18, 2024 • 10:00 AM - 6:00 PM</p>
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-bold text-primary">REF: TY-82A1B9X</span>
                        <Button variant="link" size="sm" className="p-0 h-auto text-accent">View QR Code</Button>
                      </div>
                    </div>
                    <div className="text-right">
                      <Button variant="outline">Manage</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md overflow-hidden">
                <div className="bg-blue-50 px-4 py-2 border-b flex justify-between items-center">
                  <span className="text-xs font-bold text-blue-700 uppercase tracking-widest">Yoga Retreat</span>
                  <Badge className="bg-blue-500 text-white border-none">Deposit Paid</Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex gap-6 items-center">
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-muted">
                      <Image src="https://picsum.photos/seed/retreat1/200/200" alt="Retreat" fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold">Himalayan Silence Center</h3>
                      <p className="text-sm text-muted-foreground mb-2">Dec 24 - Dec 30, 2024</p>
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-bold text-primary">REF: TY-K821M0P</span>
                        <Button variant="link" size="sm" className="p-0 h-auto text-accent">Pre-Arrival Guide</Button>
                      </div>
                    </div>
                    <div className="text-right">
                      <Button variant="outline">Manage</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="past" className="space-y-4">
              <div className="text-center py-12 bg-white rounded-xl shadow-inner border border-dashed">
                <History className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-xl font-bold">No past trips yet</h2>
                <p className="text-muted-foreground">Once you complete an adventure, it will show up here.</p>
                <Button className="mt-6 bg-primary text-white">Find My First Adventure</Button>
              </div>
            </TabsContent>

            <TabsContent value="favorites" className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="overflow-hidden border-none shadow-sm group cursor-pointer">
                <div className="relative h-32">
                  <Image src="https://picsum.photos/seed/beach/400/200" alt="Fav" fill className="object-cover" />
                  <div className="absolute top-2 right-2">
                    <Button size="icon" variant="ghost" className="bg-white/80 rounded-full h-8 w-8 text-red-500">
                      <Heart className="w-4 h-4 fill-current" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-3">
                  <h4 className="font-bold">Coastal Flow Wellness</h4>
                  <p className="text-xs text-muted-foreground">Varkala, Kerala</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
