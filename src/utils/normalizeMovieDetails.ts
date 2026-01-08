import type { MovieDetails } from "../types/movie-details";
import type { OmdbMovieDetailsResponse } from "../types/ombd";

export function normalizeMovieDetails(
  data: OmdbMovieDetailsResponse
): MovieDetails {
  return {
    id: data.imdbID,
    title: data.Title,
    year: Number(data.Year),
    runtime:
      data.Runtime !== "N/A" ? Number(data.Runtime.replace(" min", "")) : null,
    released: data.Released,
    genre: data.Genre.split(", "),
    director: data.Director,
    actors: data.Actors.split(", "),
    plot: data.Plot,
    poster: data.Poster,
    imdbRating: data.imdbRating !== "N/A" ? Number(data.imdbRating) : null,
  };
}
