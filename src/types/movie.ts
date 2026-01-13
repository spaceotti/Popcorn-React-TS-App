export type Movie = {
  id: string;
  title: string;
  year: number | null;
  poster: string;
};

export type WatchedMovie = Movie & {
  runtime: number | null;
  imdbRating: number;
  userRating?: number;
  countRatingDecisions: number;
};
