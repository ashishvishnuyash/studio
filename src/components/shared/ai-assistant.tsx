
"use client";

import { useState } from "react";
import { askAboutRetreatOrTripDetails } from "@/ai/flows/listing-qa";
import { summarizeListing } from "@/ai/flows/summarize-listing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Sparkles, Send, Loader2, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

interface AIAssistantProps {
  listingId: string;
  description: string;
  title: string;
}

export function AIAssistant({ listingId, description, title }: AIAssistantProps) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [summarizing, setSummarizing] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) return;
    setLoading(true);
    try {
      const result = await askAboutRetreatOrTripDetails({
        listingDescription: description,
        question: question,
      });
      setAnswer(result.answer);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSummarize = async () => {
    setSummarizing(true);
    try {
      const result = await summarizeListing({ description });
      setSummary(result);
    } catch (error) {
      console.error(error);
    } finally {
      setSummarizing(false);
    }
  };

  return (
    <div className="space-y-6 mt-8">
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader className="flex flex-row items-center gap-2 pb-2">
          <Sparkles className="w-5 h-5 text-accent" />
          <CardTitle className="text-lg font-headline">AI Travel Assistant</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {!summary && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleSummarize} 
              disabled={summarizing}
              className="bg-white border-primary/20 text-primary"
            >
              {summarizing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
              Generate Quick AI Summary
            </Button>
          )}
          
          {summary && (
            <div className="bg-white/80 p-4 rounded-lg text-sm italic border-l-4 border-accent">
              "{summary}"
            </div>
          )}

          <div className="space-y-3">
            <p className="text-sm font-medium">Ask a question about {title}:</p>
            <div className="flex gap-2">
              <Input 
                placeholder="What's the difficulty? Is gear provided?" 
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                className="bg-white"
              />
              <Button onClick={handleAsk} disabled={loading} size="icon" className="shrink-0 bg-accent text-white">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </Button>
            </div>
            
            {answer && (
              <div className="mt-4 animate-in fade-in slide-in-from-top-1">
                <div className="flex gap-2 items-start">
                  <div className="bg-primary/10 p-2 rounded-full mt-1">
                    <MessageSquare className="w-3 h-3 text-primary" />
                  </div>
                  <div className="flex-1 bg-white p-3 rounded-lg text-sm shadow-sm">
                    {answer}
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
