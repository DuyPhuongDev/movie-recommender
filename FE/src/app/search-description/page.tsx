"use client";

import { useState } from "react";
import { Header } from "@/shared/components/layout/header";
import { Footer } from "@/shared/components/layout/footer";
import { Button } from "@/shared/components/ui/button";
import { Textarea } from "@/shared/components/ui/textarea";
import { MovieCard } from "@/shared/components/movie/movie-card";
import { Search, Sparkles, Loader2 } from "lucide-react";

export default function SearchByDescriptionPage() {
  const [description, setDescription] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!description.trim()) return;

    setIsSearching(true);
    setHasSearched(true);

    // Simulate API call - replace with actual recommendation system API
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock results based on description
    const mockResults = [
      {
        id: "1",
        title: "Inception",
        image: "/inception-movie-poster.jpg",
        year: "2010",
        rating: 8.8,
        genre: "Sci-Fi",
      },
      {
        id: "2",
        title: "The Matrix",
        image: "/matrix-movie-poster.jpg",
        year: "1999",
        rating: 8.7,
        genre: "Sci-Fi",
      },
      {
        id: "3",
        title: "Interstellar",
        image: "/interstellar-movie-poster.jpg",
        year: "2014",
        rating: 8.6,
        genre: "Sci-Fi",
      },
      {
        id: "4",
        title: "Blade Runner 2049",
        image: "/blade-runner-poster.jpg",
        year: "2017",
        rating: 8.0,
        genre: "Sci-Fi",
      },
      {
        id: "5",
        title: "Arrival",
        image: "/arrival-movie-poster.jpg",
        year: "2016",
        rating: 7.9,
        genre: "Sci-Fi",
      },
      {
        id: "6",
        title: "Ex Machina",
        image: "/ex-machina-poster.jpg",
        year: "2014",
        rating: 7.7,
        genre: "Sci-Fi",
      },
    ];

    setSearchResults(mockResults);
    setIsSearching(false);
  };

  const examplePrompts = [
    "A mind-bending thriller about dreams within dreams",
    "Action-packed superhero movie with great visual effects",
    "Romantic comedy set in a beautiful European city",
    "Dark and gritty crime drama with complex characters",
    "Family-friendly animated adventure with heartwarming story",
    "Psychological horror that keeps you on the edge",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">
                AI-Powered Movie Discovery
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Describe Your Perfect Movie
            </h1>
            <p className="text-lg text-muted-foreground">
              Tell us what kind of movie you're in the mood for, and our AI will
              recommend the perfect matches
            </p>
          </div>

          {/* Search Box */}
          <div className="max-w-3xl mx-auto mb-16">
            <div className="bg-card border border-border rounded-xl p-6">
              <label className="block text-sm font-medium mb-3">
                What are you looking for?
              </label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Example: I want a sci-fi movie with time travel, amazing visual effects, and a complex storyline that makes you think..."
                className="min-h-[120px] mb-4 resize-none bg-background"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.ctrlKey) {
                    handleSearch();
                  }
                }}
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  Press Ctrl + Enter to search
                </span>
                <Button
                  onClick={handleSearch}
                  disabled={!description.trim() || isSearching}
                  className="bg-primary hover:bg-primary/90"
                >
                  {isSearching ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Find Movies
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Example Prompts */}
            <div className="mt-6">
              <p className="text-sm text-muted-foreground mb-3">
                Try one of these examples:
              </p>
              <div className="flex flex-wrap gap-2">
                {examplePrompts.map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() => setDescription(prompt)}
                    className="text-xs bg-muted hover:bg-muted/80 text-foreground px-3 py-2 rounded-lg transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Search Results */}
          {hasSearched && (
            <div className="max-w-7xl mx-auto">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Recommended Movies</h2>
                <p className="text-muted-foreground">
                  Based on your description, here are the best matches
                </p>
              </div>

              {isSearching ? (
                <div className="flex items-center justify-center py-20">
                  <div className="text-center">
                    <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Analyzing your preferences...
                    </p>
                  </div>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {searchResults.map((movie) => (
                    <MovieCard
                      key={movie.id}
                      title={movie.title}
                      imageUrl={movie.image}
                      rating={movie.rating}
                      duration={movie.duration}
                      isNew={movie.isNew}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <p className="text-muted-foreground">
                    No results found. Try a different description.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
