import type { Movie } from "../types/movie";

type MovieFilmProps = {
  movie: Movie;
  onSelectMovie: (id: string) => void;
};

const MovieFilm = ({ movie, onSelectMovie }: MovieFilmProps) => {
  return (
    <li onClick={() => onSelectMovie(movie.id)}>
      <img src={movie.poster} alt={`${movie.title} poster`} />
      <h3>{movie.title}</h3>
      <div>
        <p>
          <span>{movie.year ?? "—"}</span>
        </p>
      </div>
    </li>
  );
};

export default MovieFilm;
