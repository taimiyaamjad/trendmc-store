'use client';

import { useState, useEffect } from 'react';
import { Wand2, Loader2, History } from 'lucide-react';
import { Metadata } from 'next';

import { getProductRecommendations } from '@/ai/flows/product-recommendations-based-on-history';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

// Note: Metadata export is for static analysis and won't work in a 'use client' file.
// For dynamic titles in client components, you'd typically use a useEffect to set document.title.
// However, we can keep it here to inform static generation if this were a server component.
export const metadata: Metadata = {
  title: 'AI Recommendations | TrendMC Store',
};

export default function RecommendationsPage() {
  const [history, setHistory] = useState<string[]>([]);
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const storedHistory = JSON.parse(localStorage.getItem('browsingHistory') || '[]');
      setHistory(storedHistory);
    } catch (e) {
      console.error("Failed to parse browsing history:", e);
      setError("Could not load your browsing history.");
    }
  }, []);

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setError(null);
    setRecommendations([]);

    try {
      const result = await getProductRecommendations({ browsingHistory: history });
      setRecommendations(result.recommendations);
    } catch (e) {
      console.error('Failed to get recommendations:', e);
      setError('Sorry, we were unable to generate recommendations at this time.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit mb-4">
            <Wand2 className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold font-headline">AI Product Recommendations</CardTitle>
          <CardDescription className="text-lg">
            Get product suggestions tailored just for you based on your recent activity.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          {history.length > 0 ? (
            <div className="w-full p-4 border rounded-lg bg-secondary/50">
              <h3 className="flex items-center gap-2 font-semibold mb-2">
                <History className="h-5 w-5" />
                Your Browsing History
              </h3>
              <p className="text-sm text-muted-foreground">
                {history.join(', ')}
              </p>
            </div>
          ) : (
            <p className="text-muted-foreground">Your browsing history is empty. Visit some product pages to get started!</p>
          )}

          <Button
            onClick={handleGetRecommendations}
            disabled={isLoading || history.length === 0}
            size="lg"
            className="w-full max-w-sm"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Get Recommendations'
            )}
          </Button>
          
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {recommendations.length > 0 && (
            <div className="w-full pt-6">
              <h3 className="text-xl font-bold font-headline text-center mb-4">Our Top Picks for You</h3>
              <ul className="space-y-2">
                {recommendations.map((rec, index) => (
                  <li key={index} className="p-4 border rounded-md bg-background hover:bg-secondary/50 transition-colors">
                    <p className="font-medium">{rec}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
