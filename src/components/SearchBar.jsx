import { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState(""); 

  function handleSubmit(event) {
    event.preventDefault();

    onSearch(query.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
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