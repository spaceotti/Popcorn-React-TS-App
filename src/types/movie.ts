export type Movie = {
  id: string;
  title: string;
  year: number | null;
  poster: string;
};

export type WatchedMovie = Movie & {
  runtime: number;
  imdbRating: number;
  userRating: number;
};
