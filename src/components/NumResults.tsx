import type { Movie } from "../types/movie";

type NumResultsProps = {
  movies: Movie[];
};

const NumResults = ({ movies }: NumResultsProps) => {
  return (
    <p className="num-results">
      Found <strong>{movies.length}</strong> results
    </p>
  );
};

export default NumResults;
