import type { Movie } from "../types/movie";
import type { OmdbSearchResponse } from "../types/ombd";
import { normalizeMovie } from "../utils/NormalizeMovie";
import { API_KEY } from "../App";
import { useFetch } from "./useFetch";

type UseMoviesResult = {
  movies: Movie[];
  isLoading: boolean;
  fetchError: string | null;
};

export function useMovies(query: string): UseMoviesResult {
  const url =
    query.length < 3
      ? null
      : `http://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`;
  const { data, isLoading, fetchError } = useFetch<OmdbSearchResponse>(url);

  const movies =
    data && data.Response === "True" ? normalizeMovie(data.Search) : [];

  return { movies, isLoading, fetchError };
}
