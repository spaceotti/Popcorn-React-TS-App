import type { WatchedMovie } from "../types/movie";

type WatchedMovieFilmProps = {
  movie: WatchedMovie;
  onDeleteWatched: (id: string) => void;
};

const WatchedMovieFilm = ({
  movie,
  onDeleteWatched,
}: WatchedMovieFilmProps) => {
  return (
    <li>
      <img src={movie.poster} alt={`${movie.title} poster`} />
      <h3>{movie.title}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{movie.runtime} min</span>
        </p>
        <button
          className="btn-delete"
          onClick={() => onDeleteWatched(movie.id)}
        >
          X
        </button>
      </div>
    </li>
  );
};

export default WatchedMovieFilm;
