import { useRef } from "react";
import { useKey } from "../hooks/useKey";

type SearchProps = {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
};

const Search = ({ query, setQuery }: SearchProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useKey("Enter", function () {
    if (document.activeElement !== inputRef.current) {
      inputRef.current?.focus();
      setQuery("");
    }
  });

  return (
    <input
      className="search"
      type="text"
      ref={inputRef}
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
};

export default Search;
