import type { WatchedMovie } from "../types/movie";

type SummaryProps = {
  watched: WatchedMovie[];
};

const Summary = ({ watched }: SummaryProps) => {
  if (watched.length === 0) return null;

  const average = (arr: (number | null | undefined)[]): number => {
    const filtered = arr.filter((n): n is number => n != null); // filter null & undefined
    if (filtered.length === 0) return 0;
    const sum = filtered.reduce((acc, cur) => acc + cur, 0);
    return +(sum / filtered.length).toFixed(1);
  };

  const avgImdbRating = average(watched.map((m) => m.imdbRating));
  const avgUserRating = average(watched.map((m) => m.userRating));
  const avgRuntime = average(watched.map((m) => m.runtime));

  return (
    <div className="summary">
      <h2>Movies you watched</h2>
      <div>
        <p>
          <span>#️⃣</span>
          <span>{watched.length} movies</span>
        </p>
        <p>
          <span>⭐️</span>
          <span>{avgImdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{avgUserRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{avgRuntime} min</span>
        </p>
      </div>
    </div>
  );
};

export default Summary;
