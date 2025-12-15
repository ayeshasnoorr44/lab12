'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, Loader2, Sparkles } from 'lucide-react';
import type { PersonalizedMakeupRecommendationsOutput } from '@/ai/flows/personalized-makeup-recommendations';
import { getRecommendations } from '@/app/actions';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const placeholderImage = PlaceHolderImages.find(p => p.id === 'recommendation-placeholder');

export function RecommendationEngine() {
  const [recommendation, setRecommendation] = useState<PersonalizedMakeupRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (formData: FormData) => {
    setIsLoading(true);
    setError(null);
    setRecommendation(null);

    const result = await getRecommendations(formData);
    
    if (result.error) {
      setError(result.error);
    } else if (result.data) {
      setRecommendation(result.data);
    }

    setIsLoading(false);
  };

  const renderRecommendation = () => {
    if (isLoading) {
      return (
        <Card className="p-6">
          <CardHeader>
            <Skeleton className="h-8 w-3/4" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </CardContent>
        </Card>
      );
    }
    if (error) {
      return (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Oops! Something went wrong.</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      );
    }
    if (recommendation) {
        const recommendationLines = recommendation.recommendations.split('\n').filter(line => line.trim() !== '');
        return (
            <Card className="bg-card/80 backdrop-blur-sm animate-in fade-in duration-500">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline">
                    <Sparkles className="text-accent" />
                    Your Personalized Recommendations
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 font-body text-card-foreground">
                    {recommendationLines.map((line, index) => {
                        if (line.match(/\*\*(.*?)\*\*/)) {
                            return <h3 key={index} className="text-lg font-bold font-headline pt-2 text-primary">{line.replace(/\*\*/g, '')}</h3>;
                        }
                        if (line.startsWith('* ') || line.startsWith('- ')) {
                            return <p key={index} className="pl-4 flex items-start"><span className="text-accent pr-2 pt-1">&#8226;</span><span>{line.substring(2)}</span></p>;
                        }
                        return <p key={index}>{line}</p>;
                    })}
                </CardContent>
            </Card>
        );
    }
    return (
      <Card className="h-full flex flex-col items-center justify-center text-center p-8 border-dashed bg-card/50">
        {placeholderImage &&
          <div className="relative w-full aspect-[4/3] mb-6 rounded-lg overflow-hidden shadow-lg">
              <Image
              src={placeholderImage.imageUrl}
              alt={placeholderImage.description}
              fill
              className="object-cover"
              data-ai-hint={placeholderImage.imageHint}
              />
          </div>
        }
        <h3 className="font-headline text-2xl font-semibold text-foreground">Your AI-Curated Look Awaits</h3>
        <p className="text-muted-foreground mt-2 font-body max-w-sm">Fill out the form to get your personalized makeup recommendations.</p>
      </Card>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
      <div className="space-y-6">
        <div className="text-center lg:text-left">
          <h2 className="text-3xl lg:text-4xl font-headline font-bold text-foreground tracking-wide">
            Discover Your Signature Look
          </h2>
          <p className="mt-2 text-muted-foreground font-body text-lg">
            Get personalized makeup recommendations powered by AI. Tell us about your style, and we'll craft the perfect look for you.
          </p>
        </div>
        <Card>
            <CardContent className="p-6">
                <form action={handleFormSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="skin-tone" className="font-headline text-base">Skin Tone</Label>
                        <Select name="skinTone" required>
                        <SelectTrigger id="skin-tone" className="w-full">
                            <SelectValue placeholder="Select your skin tone" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Fair">Fair</SelectItem>
                            <SelectItem value="Light">Light</SelectItem>
                            <SelectItem value="Medium">Medium</SelectItem>
                            <SelectItem value="Tan">Tan</SelectItem>
                            <SelectItem value="Dark">Dark</SelectItem>
                            <SelectItem value="Deep">Deep</SelectItem>
                        </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="frequently-used-products" className="font-headline text-base">Your Go-To Products</Label>
                        <Textarea
                        id="frequently-used-products"
                        name="frequentlyUsedProducts"
                        placeholder="e.g., Fenty Beauty foundation, NARS concealer, Maybelline mascara..."
                        required
                        rows={3}
                        />
                        <p className="text-sm text-muted-foreground font-body">List some makeup products you use often.</p>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="trending-looks" className="font-headline text-base">Trending Looks You Like</Label>
                        <Textarea
                        id="trending-looks"
                        name="trendingLooks"
                        placeholder="e.g., Latte makeup, glossy lips, 'clean girl' aesthetic..."
                        required
                        rows={3}
                        />
                        <p className="text-sm text-muted-foreground font-body">Mention any current trends or styles you're interested in.</p>
                    </div>
                    <Button type="submit" className="w-full !mt-8 transition-transform hover:scale-105" size="lg" disabled={isLoading}>
                        {isLoading ? <Loader2 className="animate-spin" /> : 'Get My Recommendations'}
                    </Button>
                </form>
            </CardContent>
        </Card>
      </div>
      <div className="lg:sticky lg:top-24">
        {renderRecommendation()}
      </div>
    </div>
  );
}
