import type { Movie } from "../types/movie";
import type { OmdbMovie } from "../types/ombd";

function normalizeYear(year: string): number | null {
  const match = year.match(/\d{4}/);
  return match ? Number(match[0]) : null;
}

export const normalizeMovie = (omdbMovies: OmdbMovie[]): Movie[] => {
  return omdbMovies.map((movie) => ({
    id: movie.imdbID,
    title: movie.Title,
    year: normalizeYear(movie.Year),
    poster: movie.Poster,
  }));
};
