import MovieDetailsView from "./MovieDetailsView";
import Loader from "./Loader";
import FetchError from "./FetchError";
import type { WatchedMovie } from "../types/movie";
import { useMovieDetails } from "../hooks/useMovieDetails";

type MovieDetailsProps = {
  selectedId: string;
  onCloseMovie: () => void;
  onAddWatched: (movie: WatchedMovie) => void;
  watched: WatchedMovie[];
};

function MovieDetails({
  selectedId,
  onCloseMovie,
  onAddWatched,
  watched,
}: MovieDetailsProps) {
  const { movie, isLoading, fetchError: error } = useMovieDetails(selectedId);

  return (
    <div>
      {isLoading && <Loader />}
      {error && <FetchError message={error} />}
      {movie && (
        <MovieDetailsView
          movie={movie}
          onCloseMovie={onCloseMovie}
          onAddWatched={onAddWatched}
          selectedId={selectedId}
          watched={watched}
        />
      )}
    </div>
  );
}

export default MovieDetails;
