"use client";

import { Header } from "@/shared/components/layout/header";
import { MovieCarousel } from "@/shared/components/movie/movie-carousel";
import { Footer } from "@/shared/components/layout/footer";
import { Button } from "@/shared/components/ui/button";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ourGenres = [
  { id: 1, title: "Action", imageUrl: "/action-movie-poster.png" },
  { id: 2, title: "Adventure", imageUrl: "/adventure-movie-poster.png" },
  { id: 3, title: "Comedy", imageUrl: "/comedy-movie-poster.png" },
  { id: 4, title: "Drama", imageUrl: "/drama-movie-poster.png" },
  { id: 5, title: "Horror", imageUrl: "/horror-movie-poster.png" },
  { id: 6, title: "Thriller", imageUrl: "/thriller-movie-poster.png" },
];

const trendingMovies = [
  {
    id: 1,
    title: "Avatar",
    imageUrl: "/generic-sci-fi-poster.png",
    rating: 8.5,
    duration: "2h 42min",
  },
  {
    id: 2,
    title: "Beauty and The Beast",
    imageUrl: "/beauty-and-the-beast-poster.jpg",
    rating: 7.8,
    duration: "2h 9min",
  },
  {
    id: 3,
    title: "The Expendables",
    imageUrl: "/expendables-poster.jpg",
    rating: 6.9,
    duration: "1h 43min",
  },
  {
    id: 4,
    title: "Hitman",
    imageUrl: "/hitman-movie-poster.jpg",
    rating: 7.2,
    duration: "1h 34min",
  },
  {
    id: 5,
    title: "Psycho",
    imageUrl: "/psycho-inspired-poster.png",
    rating: 8.9,
    duration: "1h 49min",
  },
];

const newReleases = [
  {
    id: 1,
    title: "Kantara",
    imageUrl: "/kantara-movie-poster.jpg",
    rating: 9.1,
    isNew: true,
  },
  {
    id: 2,
    title: "Avengers: Endgame",
    imageUrl: "/avengers-endgame-poster.jpg",
    rating: 8.4,
    isNew: true,
  },
  {
    id: 3,
    title: "John Wick 4",
    imageUrl: "/john-wick-4-poster.jpg",
    rating: 8.7,
    isNew: true,
  },
  {
    id: 4,
    title: "Interstellar",
    imageUrl: "/interstellar-inspired-poster.png",
    rating: 8.6,
    isNew: true,
  },
  {
    id: 5,
    title: "Tenet",
    imageUrl: "/generic-spy-thriller-poster.png",
    rating: 7.8,
    isNew: true,
  },
];

const mustWatchMovies = [
  {
    id: 1,
    title: "Kantara",
    imageUrl: "/kantara-movie-poster.jpg",
    rating: 9.1,
  },
  {
    id: 2,
    title: "Rocketry",
    imageUrl: "/rocketry-movie-poster.jpg",
    rating: 8.5,
  },
  {
    id: 3,
    title: "Blade Runner 2049",
    imageUrl: "/blade-runner-2049-poster.jpg",
    rating: 8.0,
  },
  { id: 4, title: "Dunkirk", imageUrl: "/dunkirk-poster.png", rating: 7.9 },
];

const heroSlides = [
  {
    id: 1,
    title: "Avengers: Endgame",
    description:
      "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions.",
    imageUrl: "/avengers-endgame-poster.jpg",
    cta: "Play Now",
  },
  {
    id: 2,
    title: "Interstellar",
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    imageUrl: "/interstellar-inspired-poster.png",
    cta: "Watch Trailer",
  },
  {
    id: 3,
    title: "John Wick: Chapter 4",
    description:
      "John Wick uncovers a path to defeating The High Table. But a new enemy with powerful alliances awaits.",
    imageUrl: "/john-wick-4-poster.jpg",
    cta: "Play Now",
  },
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide((index + heroSlides.length) % heroSlides.length);
  };

  const activeSlide = heroSlides[currentSlide];

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-16">
        {/* Hero Section (Slider) */}
        <section className="relative h-[600px] overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-700"
              style={{
                backgroundImage: `url(${activeSlide.imageUrl})`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
          </div>

          <div className="relative container mx-auto px-6 h-full flex items-center">
            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/30 backdrop-blur">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-semibold">Featured</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold drop-shadow-lg">
                {activeSlide.title}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl drop-shadow">
                {activeSlide.description}
              </p>

              <div className="flex items-center gap-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 gap-2 shadow-lg"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M3 2v12l10-6z" fill="white" />
                  </svg>
                  {activeSlide.cta}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-muted bg-background/40 backdrop-blur"
                >
                  +
                </Button>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button
                  onClick={() => goToSlide(currentSlide - 1)}
                  className="p-2 rounded-full bg-background/60 backdrop-blur border border-border hover:bg-background"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => goToSlide(currentSlide + 1)}
                  className="p-2 rounded-full bg-background/60 backdrop-blur border border-border hover:bg-background"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2">
                  {heroSlides.map((slide, index) => (
                    <button
                      key={slide.id}
                      onClick={() => goToSlide(index)}
                      className={`h-1.5 rounded-full transition-all ${
                        index === currentSlide
                          ? "w-8 bg-primary"
                          : "w-3 bg-muted-foreground/50"
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Carousels */}
        <div className="container mx-auto px-6 space-y-12 mt-12">
          <MovieCarousel title="Our Genres" movies={ourGenres} />
          <MovieCarousel
            title="Popular Top 10 In Genres"
            movies={trendingMovies}
          />
          <MovieCarousel title="Trending Now" movies={trendingMovies} />
          <MovieCarousel title="New Releases" movies={newReleases} />
          <MovieCarousel title="Must - Watch Movies" movies={mustWatchMovies} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
