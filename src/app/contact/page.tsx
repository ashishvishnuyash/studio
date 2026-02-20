
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast({
      title: "Message Sent",
      description: "We've received your message and will get back to you soon!",
    });
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline mb-4">Get in Touch</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions about a rental, event, or retreat? Our team is here to help you plan your perfect escape.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-primary">Contact Details</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold">Our Hub</p>
                    <p className="text-sm text-muted-foreground">123 Adventure Lane, Indiranagar, Bangalore, KA 560038</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold">Phone</p>
                    <p className="text-sm text-muted-foreground">+91 80 1234 5678</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold">Email</p>
                    <p className="text-sm text-muted-foreground">support@wanderlustexplorer.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-accent/5 p-8 rounded-3xl border border-accent/10">
              <h3 className="font-bold text-primary mb-2">Support Hours</h3>
              <p className="text-sm text-muted-foreground mb-4">Our concierge team is available to assist you:</p>
              <ul className="text-sm space-y-2 text-primary font-medium">
                <li className="flex justify-between"><span>Mon - Fri:</span> <span>9:00 AM - 8:00 PM</span></li>
                <li className="flex justify-between"><span>Sat - Sun:</span> <span>10:00 AM - 6:00 PM</span></li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-none shadow-2xl rounded-3xl overflow-hidden">
              <CardHeader className="bg-primary text-white p-8">
                <CardTitle className="text-2xl">Send us a Message</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                {submitted ? (
                  <div className="py-12 text-center space-y-6">
                    <div className="bg-green-100 text-green-700 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-primary">Thank You!</h3>
                      <p className="text-muted-foreground">Your message has been successfully transmitted. We aim to respond within 24 hours.</p>
                    </div>
                    <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-xl">Send Another Message</Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" placeholder="John Doe" required className="rounded-xl h-12" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="john@example.com" required className="rounded-xl h-12" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input id="subject" placeholder="Rental Inquiry" required className="rounded-xl h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea id="message" placeholder="How can we help you?" required className="rounded-xl min-h-[150px]" />
                    </div>
                    <Button type="submit" className="w-full bg-accent text-white h-14 rounded-xl text-lg font-bold shadow-lg shadow-accent/30 hover:bg-accent/90 transition-all flex items-center justify-center gap-2">
                      Send Message <Send className="w-5 h-5" />
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
