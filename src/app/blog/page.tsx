
"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";

const BLOG_POSTS = [
  {
    id: "1",
    title: "Top 10 E-Bike Trails in the Himalayas",
    excerpt: "Discover the most breathtaking routes for your next electric adventure in the mountains.",
    author: "Arjun Sharma",
    date: "Dec 10, 2024",
    category: "Adventure",
    image: "https://picsum.photos/seed/blog1/800/450",
  },
  {
    id: "2",
    title: "Finding Inner Peace: A Guide to Silent Retreats",
    excerpt: "What to expect from your first silent meditation retreat and how to prepare your mind.",
    author: "Sarah Jenkins",
    date: "Dec 05, 2024",
    category: "Wellness",
    image: "https://picsum.photos/seed/blog2/800/450",
  },
  {
    id: "3",
    title: "Sustainable Travel: Why E-Bikes are the Future",
    excerpt: "How switching to electric mobility is changing the way we explore local cultures responsibly.",
    author: "Michael Chen",
    date: "Nov 28, 2024",
    category: "Sustainability",
    image: "https://picsum.photos/seed/blog3/800/450",
  },
  {
    id: "4",
    title: "Local Festivals: Experience India's Vibrant Culture",
    excerpt: "A curated list of hidden local festivals you won't find in typical travel brochures.",
    author: "Priya Das",
    date: "Nov 15, 2024",
    category: "Culture",
    image: "https://picsum.photos/seed/blog4/800/450",
  }
];

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline mb-4">Wanderlust Stories</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Tips, guides, and inspiration for your next sustainable adventure.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {BLOG_POSTS.map((post) => (
          <Card key={post.id} className="overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col group">
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image 
                src={post.image} 
                alt={post.title} 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <Badge className="absolute top-4 left-4 bg-primary text-white border-none px-3 py-1">
                {post.category}
              </Badge>
            </div>
            <CardHeader className="p-6 pb-2">
              <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {post.date}
                </div>
                <div className="flex items-center gap-1">
                  <User className="w-3 h-3" /> {post.author}
                </div>
              </div>
              <CardTitle className="text-2xl font-bold text-primary group-hover:text-accent transition-colors leading-tight">
                {post.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 flex-1 flex flex-col">
              <p className="text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
              <div className="mt-auto">
                <Button variant="link" className="p-0 h-auto text-accent font-bold flex items-center gap-2 group/btn">
                  Read More <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-20 bg-primary/5 rounded-3xl p-10 md:p-16 text-center border border-primary/10">
        <h2 className="text-3xl font-bold text-primary mb-4 font-headline">Join Our Newsletter</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Get the latest travel stories and exclusive retreat offers delivered straight to your inbox.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 px-6 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <Button className="bg-primary text-white px-8 py-3 rounded-xl font-bold">Subscribe</Button>
        </div>
      </div>
    </div>
  );
}
