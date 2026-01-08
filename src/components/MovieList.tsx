import type { Movie } from "../types/movie";
import MovieFilm from "./MovieFilm";

type MovieListProps = {
  movies: Movie[];
  onSelectMovie: (id: string) => void;
};

const MovieList = ({ movies, onSelectMovie }: MovieListProps) => {
  return (
    <ul className="list list-movies">
      {movies?.map((movie) => (
        <MovieFilm movie={movie} key={movie.id} onSelectMovie={onSelectMovie} />
      ))}
    </ul>
  );
};

export default MovieList;
