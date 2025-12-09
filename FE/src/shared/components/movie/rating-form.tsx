"use client";

import type React from "react";

import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Textarea } from "@/shared/components/ui/textarea";
import { Label } from "@/shared/components/ui/label";

export function RatingForm() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [review, setReview] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("[v0] Submitting rating:", { rating, review });
    // Handle rating submission here
    setRating(0);
    setReview("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-secondary rounded-lg p-6 space-y-4"
    >
      <div>
        <Label className="text-base font-semibold mb-3 block">
          Your Rating
        </Label>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="transition-transform hover:scale-110"
            >
              <Star
                className={`w-8 h-8 ${
                  star <= (hoveredRating || rating)
                    ? "fill-yellow-500 text-yellow-500"
                    : "text-muted-foreground"
                }`}
              />
            </button>
          ))}
          {rating > 0 && (
            <span className="ml-2 text-lg font-medium">{rating}.0</span>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="review" className="text-base font-semibold mb-3 block">
          Your Review (Optional)
        </Label>
        <Textarea
          id="review"
          placeholder="Share your thoughts about this movie..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
          className="min-h-[120px] bg-background border-border resize-none"
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-primary hover:bg-primary/90"
        disabled={rating === 0}
      >
        Submit Rating
      </Button>
    </form>
  );
}
