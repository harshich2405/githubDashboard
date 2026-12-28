import { useEffect, useRef } from "react";
import "./SearchBar.css";

function SearchBar({ query, setQuery, onSearch }) {
  const inputRef = useRef(null);

  // Automatically focus the input when mounted
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    onSearch(query.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        ref={inputRef}
        placeholder="Search GitHub users..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <button type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
