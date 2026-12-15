import { useState, useEffect } from "react";
import UserCard from "./components/UserCard";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchUsers(query = "") {
    setLoading(true);
    setError("");

    try {
      let url;

      if (query) {
        url = `https://api.github.com/search/users?q=${encodeURIComponent(query)}`;
      } else {
        url = "https://api.github.com/users";
      }

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.status}`);
      }

      const data = await response.json();

      if (query) {
        setUsers(data.items);
      } else {
        setUsers(data);
      }

    } catch (error) {
      console.error("Error fetching users:", error);
      setError("Unable to fetch GitHub users.");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>GitHub User Dashboard</h1>

      <SearchBar onSearch={fetchUsers} />

      {loading && <p role="status">Loading users...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && users.length === 0 && (
        <p>No users found.</p>
      )}

      <div className="users-container">
        {!loading &&
          users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
      </div>
    </div>
  );
}

export default App;