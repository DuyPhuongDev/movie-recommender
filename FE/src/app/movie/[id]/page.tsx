"use client";

import { Header } from "@/shared/components/layout/header";
import { Footer } from "@/shared/components/layout/footer";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { MovieCarousel } from "@/shared/components/movie/movie-carousel";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/shared/components/ui/avatar";
import {
  Star,
  Calendar,
  Languages,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
  MessageSquare,
} from "lucide-react";
import { useState } from "react";

const cast = [
  { id: 1, name: "Actor 1", imageUrl: "/actor-portrait.png" },
  { id: 2, name: "Actor 2", imageUrl: "/actor-portrait.png" },
  { id: 3, name: "Actor 3", imageUrl: "/actor-portrait.png" },
  { id: 4, name: "Actor 4", imageUrl: "/actor-portrait.png" },
  { id: 5, name: "Actor 5", imageUrl: "/actor-portrait.png" },
  { id: 6, name: "Actor 6", imageUrl: "/actor-portrait.png" },
  { id: 7, name: "Actor 7", imageUrl: "/actor-portrait.png" },
  { id: 8, name: "Actor 8", imageUrl: "/actor-portrait.png" },
];

const initialReviews = [
  {
    id: 1,
    author: "Aniket Roy",
    avatar: "/placeholder-user.jpg",
    rating: 4.5,
    date: "2 days ago",
    likes: 24,
    text: "This movie was recommended to me by a very good friend who went to the cinema to watch but I had a regretful bound so couldn't watch it. The cinematography and folklore elements are absolutely stunning!",
  },
  {
    id: 2,
    author: "Swaraj",
    avatar: "/placeholder-user.jpg",
    rating: 5,
    date: "1 week ago",
    text: "A restless king promises his lands to the local tribals in exchange of a strong (herlyuk). A deity of Karan Village; wherein he finds solace and peace of mind. Masterpiece of Indian cinema!",
  },
  {
    id: 3,
    author: "Priya Sharma",
    avatar: "/placeholder-user.jpg",
    rating: 5,
    date: "2 weeks ago",
    text: "Absolutely phenomenal! The cultural authenticity and powerful storytelling make this a must-watch. Rishab Shetty's performance is outstanding.",
  },
];

const recommendedMovies = [
  {
    id: 2,
    title: "KGF Chapter 2",
    imageUrl: "/kgf-chapter-2-movie-poster.jpg",
    rating: 4.3,
    duration: "2h 48m",
  },
  {
    id: 3,
    title: "RRR",
    imageUrl: "/rrr-movie-poster.jpg",
    rating: 4.8,
    duration: "3h 2m",
  },
  {
    id: 4,
    title: "Vikrant Rona",
    imageUrl: "/vikrant-rona-poster.jpg",
    rating: 4.0,
    duration: "2h 27m",
  },
  {
    id: 5,
    title: "Pushpa",
    imageUrl: "/pushpa-movie-poster.jpg",
    rating: 4.2,
    duration: "2h 59m",
  },
  {
    id: 6,
    title: "777 Charlie",
    imageUrl: "/777-charlie-movie-poster.jpg",
    rating: 4.6,
    duration: "2h 44m",
  },
];

export default function MovieDetailPage() {
  const [reviews, setReviews] = useState(initialReviews);
  const [showAddReview, setShowAddReview] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    text: "",
  });

  const handleAddReview = () => {
    if (newReview.text.trim()) {
      const review = {
        id: reviews.length + 1,
        author: "You",
        location: "From Your Location",
        avatar: "/placeholder-user.jpg",
        rating: newReview.rating,
        date: "Just now",
        likes: 0,
        text: newReview.text,
      };
      setReviews([review, ...reviews]);
      setNewReview({ rating: 5, text: "" });
      setShowAddReview(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-[620px] overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center scale-105"
              style={{
                backgroundImage:
                  "url(/kantara-movie-poster.jpg?height=900&width=1920&query=kantara%20movie%20forest%20warrior%20scene)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background/80 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative container mx-auto px-6 h-full flex items-center">
            <div className="max-w-4xl space-y-8">
              <div className="inline-flex items-center gap-3 bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/30 backdrop-blur shadow-lg">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-semibold uppercase tracking-wide">
                  Trending • Action • Adventure
                </span>
              </div>

              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold drop-shadow-lg">
                  Kantara
                </h1>
                <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed drop-shadow">
                  A fiery young man clashes with an unflinching forest officer
                  in a south Indian village where spirituality, fate and
                  folklore rule the lands.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 gap-2 shadow-xl shadow-primary/25"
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
                  Play Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border bg-background/60 backdrop-blur hover:bg-background"
                >
                  + Add to List
                </Button>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2 bg-background/60 backdrop-blur px-3 py-2 rounded-full border border-border/60">
                    <span className="font-semibold text-foreground">IMDb</span>
                    <span className="text-primary font-bold">9.1</span>
                  </div>
                  <div className="flex items-center gap-2 bg-background/60 backdrop-blur px-3 py-2 rounded-full border border-border/60">
                    <span className="text-xs">2022 • 2h 30m • Kannada</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <div className="container mx-auto px-6 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <div className="bg-card rounded-lg p-6 border border-border">
                <h2 className="text-xl font-semibold mb-4">Description</h2>
                <p className="text-muted-foreground leading-relaxed">
                  A fiery young man clashes with an unflinching forest officer
                  in a south indian village where spirituality, fate and
                  folklore rule the lands.
                </p>
              </div>

              {/* Cast */}
              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Cast</h2>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
                  {cast.map((actor) => (
                    <div key={actor.id} className="flex flex-col items-center">
                      <Avatar className="w-16 h-16">
                        <AvatarImage
                          src={actor.imageUrl || "/placeholder.svg"}
                          alt={actor.name}
                        />
                        <AvatarFallback>{actor.name[0]}</AvatarFallback>
                      </Avatar>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div className="bg-card rounded-xl border border-border overflow-hidden shadow-lg">
                <div className="flex items-center justify-between p-6 bg-gradient-to-r from-card to-secondary/20 border-b border-border">
                  <div>
                    <h2 className="text-2xl font-bold">Reviews</h2>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                        <span className="text-sm font-semibold">4.8</span>
                        <span className="text-xs text-muted-foreground">
                          ({reviews.length} reviews)
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => setShowAddReview(!showAddReview)}
                    size="lg"
                    className="bg-primary hover:bg-primary/90 gap-2 shadow-lg hover:shadow-xl transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    Write a Review
                  </Button>
                </div>

                {/* Add Review Form */}
                {showAddReview && (
                  <div className="p-8 bg-gradient-to-br from-secondary/30 to-secondary/10 border-b border-border backdrop-blur-sm">
                    <div className="max-w-3xl mx-auto">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold">
                          Share Your Thoughts
                        </h3>
                        <button
                          onClick={() => {
                            setShowAddReview(false);
                            setNewReview({ rating: 5, text: "" });
                          }}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Rating Selection */}
                      <div className="mb-6">
                        <label className="text-sm font-medium mb-3 block">
                          Rate this movie
                        </label>
                        <div className="flex items-center gap-3 bg-card p-4 rounded-lg border border-border">
                          {[1, 2, 3, 4, 5].map((rating) => (
                            <button
                              key={rating}
                              onClick={() =>
                                setNewReview({ ...newReview, rating })
                              }
                              className="group transition-transform hover:scale-110"
                            >
                              <Star
                                className={`w-10 h-10 transition-all ${
                                  rating <= newReview.rating
                                    ? "fill-yellow-500 text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]"
                                    : "text-muted-foreground hover:text-yellow-400"
                                }`}
                              />
                            </button>
                          ))}
                          <div className="ml-4 px-4 py-2 bg-primary/20 rounded-full">
                            <span className="text-2xl font-bold text-primary">
                              {newReview.rating}.0
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Review Text */}
                      <div className="mb-6">
                        <label className="text-sm font-medium mb-3 block">
                          Your review
                        </label>
                        <textarea
                          value={newReview.text}
                          onChange={(e) =>
                            setNewReview({ ...newReview, text: e.target.value })
                          }
                          placeholder="What did you think about this movie? Share your experience..."
                          className="w-full min-h-[140px] bg-card border-2 border-border rounded-lg p-4 text-sm resize-none focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50"
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          {newReview.text.length} characters
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3 justify-end">
                        <Button
                          variant="outline"
                          size="lg"
                          onClick={() => {
                            setShowAddReview(false);
                            setNewReview({ rating: 5, text: "" });
                          }}
                          className="min-w-[100px]"
                        >
                          Cancel
                        </Button>
                        <Button
                          size="lg"
                          onClick={handleAddReview}
                          disabled={!newReview.text.trim()}
                          className="bg-primary hover:bg-primary/90 min-w-[140px] shadow-lg disabled:opacity-50"
                        >
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Post Review
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Reviews List */}
                <div className="divide-y divide-border/50">
                  {reviews.map((review) => (
                    <div
                      key={review.id}
                      className="p-6 hover:bg-secondary/20 transition-all duration-200 group"
                    >
                      <div className="flex gap-5">
                        {/* Avatar */}
                        <Avatar className="w-14 h-14 flex-shrink-0 ring-2 ring-border group-hover:ring-primary/30 transition-all">
                          <AvatarImage
                            src={review.avatar}
                            alt={review.author}
                          />
                          <AvatarFallback className="bg-gradient-to-br from-primary/30 to-primary/10 text-primary font-bold text-lg">
                            {review.author[0]}
                          </AvatarFallback>
                        </Avatar>

                        {/* Review Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-bold text-base">
                                  {review.author}
                                </h3>
                                {/* Rating Badge */}
                                <div className="flex items-center gap-1 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 px-2.5 py-0.5 rounded-full border border-yellow-500/30">
                                  <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                                  <span className="text-xs font-bold text-yellow-500">
                                    {review.rating}
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <span>{review.date}</span>
                              </div>
                            </div>
                          </div>

                          {/* Review Text */}
                          <p className="text-sm text-foreground/80 leading-relaxed mb-4">
                            {review.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {reviews.length > 2 && (
                  <div className="flex items-center justify-between p-6 bg-gradient-to-r from-secondary/10 to-transparent border-t border-border/50">
                    <p className="text-sm text-muted-foreground">
                      Showing{" "}
                      <span className="font-semibold text-foreground">
                        {reviews.length}
                      </span>{" "}
                      of{" "}
                      <span className="font-semibold text-foreground">
                        {reviews.length}
                      </span>{" "}
                      reviews
                    </p>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-full w-9 h-9 p-0"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <div className="flex gap-1.5 mx-2">
                        <button className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
                          1
                        </button>
                        <button className="w-8 h-8 rounded-full bg-secondary text-muted-foreground text-sm font-semibold hover:bg-secondary/80 transition-colors">
                          2
                        </button>
                        <button className="w-8 h-8 rounded-full bg-secondary text-muted-foreground text-sm font-semibold hover:bg-secondary/80 transition-colors">
                          3
                        </button>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-full w-9 h-9 p-0"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Release Year */}
              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Released Year</span>
                </div>
                <p className="text-lg font-semibold">2022</p>
              </div>

              {/* Available Languages */}
              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-center gap-2 text-muted-foreground mb-3">
                  <Languages className="w-4 h-4" />
                  <span className="text-sm">Available Languages</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">English</Badge>
                  <Badge variant="outline">Hindi</Badge>
                  <Badge variant="outline">Tamil</Badge>
                  <Badge variant="outline">Telugu</Badge>
                  <Badge variant="outline">Kannada</Badge>
                </div>
              </div>

              {/* Genres */}
              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="text-sm text-muted-foreground mb-3">Genres</div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Action</Badge>
                  <Badge variant="secondary">Adventure</Badge>
                </div>
              </div>

              {/* Director */}
              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="text-sm text-muted-foreground mb-3">
                  Director
                </div>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src="/director-portrait.png" />
                    <AvatarFallback>RS</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">Rishab Shetty</p>
                    <p className="text-sm text-muted-foreground">From India</p>
                  </div>
                </div>
              </div>

              {/* Music */}
              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="text-sm text-muted-foreground mb-3">Music</div>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src="/music-composer-portrait.jpg" />
                    <AvatarFallback>BA</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">B. Ajaneesh Loknath</p>
                    <p className="text-sm text-muted-foreground">From India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Recommended Movies Section */}
        <section className="container mx-auto px-6 mb-12">
          <MovieCarousel
            title="Recommended For You"
            movies={recommendedMovies}
          />
        </section>

        {/* Similar Movies Section */}
        <section className="container mx-auto px-6 mb-12">
          <MovieCarousel title="Similar Movies" movies={recommendedMovies} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
