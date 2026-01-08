import { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import Main from "./components/Main";
import type { Movie, WatchedMovie } from "./types/movie";
import type { OmdbSearchResponse } from "./types/ombd";
import Logo from "./components/Logo";
import Search from "./components/Search";
import NumResults from "./components/NumResults";
import MovieList from "./components/MovieList";
import Summary from "./components/Summary";
import WatchedList from "./components/WatchedList";
import Box from "./components/Box";
import { normalizeMovie } from "./utils/NormalizeMovie";
import Loader from "./components/Loader";
import MovieDetails from "./components/MovieDetails";
import FetchError from "./components/FetchError";

export const API_KEY = "39d9cab7";

const tempWatchedData: WatchedMovie[] = [
  {
    id: "tt1375666",
    title: "Inception",
    year: 2010,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    id: "tt0088763",
    title: "Back to the Future",
    year: 1985,
    poster:
      "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];

export default function App() {
  const [query, setQuery] = useState<string>("inception");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [watched, setWatched] = useState<WatchedMovie[]>(tempWatchedData);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  function handleSelectMovie(id: string) {
    setSelectedId((selectedId) => (id === selectedId ? null : id));
  }

  function handleCloseMovie() {
    setSelectedId(null);
  }

  useEffect(() => {
    const fetchMovies = async (): Promise<void> => {
      try {
        setIsLoading(true);
        setFetchError(null);
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
        );
        if (!res.ok) throw new Error(`Did not receive expected data`);
        const data: OmdbSearchResponse = await res.json();
        if (data.Response === "False") {
          throw new Error(data.Error);
        }
        setMovies(normalizeMovie(data.Search));
        console.log(data.Search);
        setFetchError(null);
      } catch (error) {
        if (error instanceof Error) {
          setFetchError(`API failed: ${error.message}`);
        } else {
          setFetchError("Unknown API error");
        }
      } finally {
        setIsLoading(false);
      }
    };
    if (query.length < 3) {
      setMovies([]);
      setFetchError(null);
      return;
    }

    setTimeout(() => {
      fetchMovies();
    }, 1000);
  }, [query]);

  return (
    <>
      <NavBar>
        <Logo />
        <Search query={query} setQuery={setQuery} />
        <NumResults movies={movies} />
      </NavBar>
      <Main>
        <Box>
          {isLoading && <Loader />}
          {fetchError && <FetchError message={fetchError} />}
          {!isLoading && !fetchError && (
            <MovieList movies={movies} onSelectMovie={handleSelectMovie} />
          )}
        </Box>
        <Box>
          {selectedId ? (
            <MovieDetails
              selectedId={selectedId}
              onCloseMovie={handleCloseMovie}
            />
          ) : (
            <>
              <Summary watched={watched} />
              <WatchedList watched={watched} />
            </>
          )}
        </Box>
      </Main>
    </>
  );
}
