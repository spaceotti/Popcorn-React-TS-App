import { useEffect, useRef, useState } from "react";
import type { WatchedMovie } from "../types/movie";
import type { MovieDetails } from "../types/movie-details";
import StarRating from "./StarRating";
import { useKey } from "../hooks/useKey";

type MovieDetailsViewProps = {
  movie: MovieDetails;
  onCloseMovie: () => void;
  onAddWatched: (movie: WatchedMovie) => void;
  selectedId: string;
  watched: WatchedMovie[];
};

export default function MovieDetailsView({
  movie,
  onCloseMovie,
  onAddWatched,
  selectedId,
  watched,
}: MovieDetailsViewProps) {
  const [userRating, setUserRating] = useState(0);
  const countRef = useRef(0);

  useEffect(() => {
    if (userRating) countRef.current = countRef.current + 1;
  }, [userRating]);

  useEffect(() => {
    if (!movie.title) return;
    document.title = `Movie | ${movie.title}`;

    return () => {
      document.title = "Popcorn";
    };
  }, [movie.title]);

  useKey("Escape", onCloseMovie);

  const imdbRating = movie.imdbRating ?? 0;
  const watchedUserRating = watched.find(
    (movie) => movie.id === selectedId
  )?.userRating;

  function handleAdd() {
    const { title, year, poster, runtime } = movie;

    const newWatchedMovie: WatchedMovie = {
      id: selectedId,
      title,
      year,
      poster,
      runtime,
      imdbRating,
      userRating,
      countRatingDecisions: countRef.current,
    };
    onAddWatched(newWatchedMovie);
    onCloseMovie();
  }

  const isWatched = watched.map((movie) => movie.id).includes(selectedId);

  return (
    <div className="details">
      <header>
        <button
          className="btn-back"
          onClick={onCloseMovie}
          aria-label="Close movie details"
        >
          &larr;
        </button>
        <img src={movie.poster} alt={`Poster of ${movie.title}`} />
        <div className="details-overview">
          <h2>{movie.title}</h2>
          <p>
            {movie.released} &bull; {movie.runtime} min
          </p>
          <p>{movie.genre.join(", ")}</p>
          <p>
            <span>⭐</span>
            {movie.imdbRating} IMDB rating{" "}
          </p>
        </div>
      </header>

      <section>
        <div className="rating">
          {!isWatched ? (
            <>
              <StarRating
                maxRating={10}
                color="#fcc419"
                size={24}
                defaultRating={0}
                onSetRating={setUserRating}
              />
              {userRating > 0 && (
                <button className="btn-add" onClick={handleAdd}>
                  + Add to list
                </button>
              )}
            </>
          ) : (
            <p>
              You already rated this movie {watchedUserRating}
              <span>⭐</span>
            </p>
          )}
        </div>

        <p>
          <em>{movie.plot}</em>
        </p>
        <p>Starring: {movie.actors.join(", ")}</p>
        <p>Directed by {movie.director}</p>
      </section>
    </div>
  );
}
