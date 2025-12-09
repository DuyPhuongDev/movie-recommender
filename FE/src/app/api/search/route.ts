import { NextResponse } from "next/server";

// Mock movie database - in production, this would query your actual database
const movies = [
  {
    id: 1,
    title: "Kantara",
    year: 2022,
    genre: "Action",
    imageUrl: "/kantara-movie-poster.jpg",
    rating: 4.5,
    keywords: ["action", "drama", "indian", "folklore", "spirituality"],
  },
  {
    id: 2,
    title: "KGF Chapter 2",
    year: 2022,
    genre: "Action",
    imageUrl: "/kgf-chapter-2-poster.jpg",
    rating: 4.3,
    keywords: ["action", "thriller", "crime", "indian"],
  },
  {
    id: 3,
    title: "RRR",
    year: 2022,
    genre: "Action",
    imageUrl: "/rrr-movie-poster.jpg",
    rating: 4.8,
    keywords: ["action", "drama", "historical", "indian"],
  },
  {
    id: 4,
    title: "Vikrant Rona",
    year: 2022,
    genre: "Adventure",
    imageUrl: "/vikrant-rona-poster.jpg",
    rating: 4.0,
    keywords: ["mystery", "thriller", "adventure", "indian"],
  },
  {
    id: 5,
    title: "Pushpa",
    year: 2021,
    genre: "Action",
    imageUrl: "/pushpa-movie-poster.jpg",
    rating: 4.2,
    keywords: ["action", "crime", "drama", "indian"],
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.toLowerCase() || "";

  if (!query) {
    return NextResponse.json({ results: [] });
  }

  // Search movies by title, genre, or keywords
  const results = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(query) ||
      movie.genre.toLowerCase().includes(query) ||
      movie.keywords.some((keyword) => keyword.includes(query))
  );

  return NextResponse.json({ results });
}
