import type { WatchedMovie } from "../types/movie";
import WatchedMovieFilm from "./WatchedMovieFilm";

type WatchedListProps = {
  watched: WatchedMovie[];
  onDeleteWatched: (id: string) => void;
};

const WatchedList = ({ watched, onDeleteWatched }: WatchedListProps) => {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedMovieFilm
          movie={movie}
          key={movie.id}
          onDeleteWatched={onDeleteWatched}
        />
      ))}
    </ul>
  );
};

export default WatchedList;
