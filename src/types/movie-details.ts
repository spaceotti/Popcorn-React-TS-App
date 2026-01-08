export type MovieDetails = {
  id: string;
  title: string;
  year: number;
  runtime: number | null;
  released: string;
  genre: string[];
  director: string;
  actors: string[];
  plot: string;
  poster: string;
  imdbRating: number | null;
};
