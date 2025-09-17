"use client";

import { useState } from "react";
import {
  generateProjectRecommendation,
  type ProjectRecommendationOutput,
} from "@/ai/flows/project-recommendation-tool";
import { aayushData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, Loader2, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function AiRecommender() {
  const [recommendation, setRecommendation] = useState<ProjectRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setRecommendation(null);
    try {
      const projectsString = aayushData.projects
        .map((p) => `${p.title}: ${p.description}`)
        .join("\n");
      const result = await generateProjectRecommendation({
        about: aayushData.about,
        skills: aayushData.skills.map((s) => s.name).join(", "),
        projects: projectsString,
      });
      setRecommendation(result);
    } catch (e) {
      console.error(e);
      setError("Failed to generate recommendation. The AI model might be busy. Please try again in a moment.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-recommender" className="bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            AI Project Recommender
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Curious what I should build next? Click the button below to get an AI-powered project suggestion based on my portfolio.
          </p>
        </div>

        <div className="mt-12 flex flex-col items-center gap-6">
          <Button
            size="lg"
            onClick={handleGenerate}
            disabled={isLoading}
            className="group"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-5 w-5 transition-transform duration-300 group-hover:scale-125" />
            )}
            Generate a Project Idea
          </Button>

          {error && (
            <Alert variant="destructive" className="max-w-xl">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {recommendation && (
            <Card className="w-full max-w-2xl animate-in fade-in-50 slide-in-from-bottom-5 duration-500">
              <CardHeader className="flex-row items-start gap-4 space-y-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border bg-background">
                  <Bot className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Project Recommendation</CardTitle>
                  <CardDescription>
                    Here is a personalized project idea for Aayush:
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold" style={{color: 'hsl(210, 22%, 29%)'}}>
                      {recommendation.recommendation}
                    </h3>
                  </div>
                  <div>
                    <h4 className="font-semibold text-muted-foreground">Reasoning:</h4>
                    <p className="mt-1 text-sm text-foreground/80">
                      {recommendation.reasoning}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
