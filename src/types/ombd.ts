// types/omdb.ts
export type OmdbMovie = {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: "movie" | "series";
};

export type OmdbSearchSuccessResponse = {
  Search: OmdbMovie[];
  totalResults: string;
  Response: "True";
};

export type OmdbSearchErrorResponse = {
  Response: "False";
  Error: string;
};

export type OmdbSearchResponse =
  | OmdbSearchSuccessResponse
  | OmdbSearchErrorResponse;

export type OmdbMovieDetailsResponse = {
  Title: string;
  Year: string;
  Runtime: string;
  Released: string;
  Genre: string;
  Director: string;
  Actors: string;
  Plot: string;
  Poster: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: "movie" | "series";
  Response: "True" | "False";
  Error?: string;
};
