import type { MovieDetails } from "../types/movie-details";
import StarRating from "./StarRating";

type MovieDetailsViewProps = {
  movie: MovieDetails;
  onCloseMovie: () => void;
};

export default function MovieDetailsView({
  movie,
  onCloseMovie,
}: MovieDetailsViewProps) {
  const imdbRating = movie.imdbRating ?? 0;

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
          <p>{movie.genre}</p>
          <p>
            <span>⭐</span>
            {movie.imdbRating} IMDB rating{" "}
          </p>
        </div>
      </header>

      <section>
        <div className="rating">
          <StarRating
            maxRating={10}
            color="#fcc419"
            size={24}
            defaultRating={Math.round(imdbRating)}
          />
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
