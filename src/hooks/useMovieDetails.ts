import { API_KEY } from "../App";
import type { MovieDetails } from "../types/movie-details";
import type { OmdbMovieDetailsResponse } from "../types/ombd";
import { normalizeMovieDetails } from "../utils/normalizeMovieDetails";
import { useFetch } from "./useFetch";

type UseMovieDetailsResult = {
  movie: MovieDetails | null;
  isLoading: boolean;
  fetchError: string | null;
};

export function useMovieDetails(
  selectedId: string | null
): UseMovieDetailsResult {
  const url = selectedId
    ? `http://www.omdbapi.com/?apikey=${API_KEY}&i=${selectedId}`
    : null;

  const { data, isLoading, fetchError } =
    useFetch<OmdbMovieDetailsResponse>(url);

  const movie =
    data && data.Response === "True" ? normalizeMovieDetails(data) : null;

  return { movie, isLoading, fetchError };
}
