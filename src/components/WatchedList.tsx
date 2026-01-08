import type { WatchedMovie } from "../types/movie";
import WatchedMovieFilm from "./WatchedMovieFilm";

type WatchedListProps = {
  watched: WatchedMovie[];
};

const WatchedList = ({ watched }: WatchedListProps) => {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedMovieFilm movie={movie} key={movie.id} />
      ))}
    </ul>
  );
};

export default WatchedList;
