import type { WatchedMovie } from "../types/movie";
import type { OmdbMovieResponse } from "../types/ombd";

export function normalizeWatchedMovie(
  apiMovie: OmdbMovieResponse,
  userRating: number
): WatchedMovie {
  return {
    id: apiMovie.imdbID,
    title: apiMovie.Title,
    year: Number(apiMovie.Year),
    poster: apiMovie.Poster,
    runtime: parseInt(apiMovie.Runtime, 10),
    imdbRating: Number(apiMovie.imdbRating),
    userRating,
  };
}
