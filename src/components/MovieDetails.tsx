import { useEffect, useState } from "react";
import { API_KEY } from "../App";
import type { MovieDetails } from "../types/movie-details";
import { normalizeMovieDetails } from "../utils/normalizeMovieDetails";
import MovieDetailsView from "./MovieDetailsView";
import type { OmdbMovieDetailsResponse } from "../types/ombd";
import Loader from "./Loader";
import FetchError from "./FetchError";

type MovieDetailsProps = {
  selectedId: string;
  onCloseMovie: () => void;
};

function MovieDetails({ selectedId, onCloseMovie }: MovieDetailsProps) {
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!selectedId) return;

    const getMovieDetails = async (): Promise<void> => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch(
          `http://www.omdbapi.com/?apikey=${API_KEY}&i=${selectedId}`
        );
        if (!response.ok) throw new Error("Failed to fetch movie details");

        const data: OmdbMovieDetailsResponse = await response.json();
        if (data.Response === "False") {
          throw new Error(data.Error || "Movie not found");
        }
        console.log(data);
        setMovie(normalizeMovieDetails(data));
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Unknown error occurred");
        }
        setMovie(null);
      } finally {
        setIsLoading(false);
      }
    };

    getMovieDetails();
  }, [selectedId]);

  return (
    <div>
      {isLoading && <Loader />}
      {error && <FetchError message={error} />}
      {movie && <MovieDetailsView movie={movie} onCloseMovie={onCloseMovie} />}
    </div>
  );
}

export default MovieDetails;
