"use client";

import { useState, useEffect } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Badge } from "@/shared/components/ui/badge";
import Link from "next/link";

interface SearchResult {
  id: number;
  title: string;
  year: number;
  genre: string;
  imageUrl: string;
  rating: number;
}

interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchDialog({ isOpen, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const searchMovies = async () => {
      setIsLoading(true);
      // Simulate API call - in production, this would call your recommendation API
      await new Promise((resolve) => setTimeout(resolve, 300));

      const mockResults: SearchResult[] = [
        {
          id: 1,
          title: "Kantara",
          year: 2022,
          genre: "Action",
          imageUrl: "/kantara-movie-poster.jpg",
          rating: 4.5,
        },
        {
          id: 2,
          title: "KGF Chapter 2",
          year: 2022,
          genre: "Action",
          imageUrl: "/kgf-chapter-2-poster.jpg",
          rating: 4.3,
        },
        {
          id: 3,
          title: "RRR",
          year: 2022,
          genre: "Action",
          imageUrl: "/rrr-movie-poster.jpg",
          rating: 4.8,
        },
        {
          id: 4,
          title: "Vikrant Rona",
          year: 2022,
          genre: "Adventure",
          imageUrl: "/vikrant-rona-poster.jpg",
          rating: 4.0,
        },
      ].filter((movie) =>
        movie.title.toLowerCase().includes(query.toLowerCase())
      );

      setResults(mockResults);
      setIsLoading(false);
    };

    const debounce = setTimeout(searchMovies, 300);
    return () => clearTimeout(debounce);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
      <div className="container mx-auto px-6 py-8 max-w-3xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Search Movies</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for movies, shows, genres..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-12 h-14 text-lg bg-card border-border"
            autoFocus
          />
        </div>

        {isLoading && (
          <div className="text-center py-8">
            <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!isLoading && query && results.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No results found for "{query}"
            </p>
          </div>
        )}

        {!isLoading && results.length > 0 && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Found {results.length} results
            </p>
            <div className="grid gap-4">
              {results.map((movie) => (
                <Link
                  key={movie.id}
                  href={`/movie/${movie.id}`}
                  onClick={onClose}
                  className="flex gap-4 p-4 rounded-lg bg-card border border-border hover:border-primary transition-colors"
                >
                  <img
                    src={movie.imageUrl || "/placeholder.svg"}
                    alt={movie.title}
                    className="w-20 h-28 object-cover rounded-md"
                  />
                  <div className="flex-1 space-y-2">
                    <h3 className="font-semibold text-lg">{movie.title}</h3>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{movie.year}</Badge>
                      <Badge variant="secondary">{movie.genre}</Badge>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="text-sm font-medium">
                        {movie.rating}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
