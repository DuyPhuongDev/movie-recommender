import { NextResponse } from "next/server";

// Mock recommendation algorithm - in production, this would use ML model
const movies = [
  {
    id: 1,
    title: "Kantara",
    genre: "Action",
    tags: ["folklore", "spirituality", "drama"],
  },
  {
    id: 2,
    title: "KGF Chapter 2",
    genre: "Action",
    tags: ["crime", "thriller", "action"],
  },
  {
    id: 3,
    title: "RRR",
    genre: "Action",
    tags: ["historical", "drama", "action"],
  },
  {
    id: 4,
    title: "Vikrant Rona",
    genre: "Adventure",
    tags: ["mystery", "thriller", "adventure"],
  },
  {
    id: 5,
    title: "Pushpa",
    genre: "Action",
    tags: ["crime", "drama", "action"],
  },
  {
    id: 6,
    title: "777 Charlie",
    genre: "Drama",
    tags: ["emotional", "adventure", "drama"],
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const movieId = searchParams.get("movieId");

  if (!movieId) {
    return NextResponse.json({ recommendations: [] });
  }

  const currentMovie = movies.find((m) => m.id === Number.parseInt(movieId));

  if (!currentMovie) {
    return NextResponse.json({ recommendations: [] });
  }

  // Simple recommendation: find movies with similar genre or tags
  const recommendations = movies
    .filter((m) => m.id !== currentMovie.id)
    .map((movie) => {
      let score = 0;
      if (movie.genre === currentMovie.genre) score += 3;
      currentMovie.tags.forEach((tag) => {
        if (movie.tags.includes(tag)) score += 1;
      });
      return { ...movie, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return NextResponse.json({ recommendations });
}
