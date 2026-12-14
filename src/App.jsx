import { useState, useEffect } from "react";
import UserCard from "./components/UserCard";
import "./App.css";

function App() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    async function fetchUsers() {
      try {
        const response = await fetch("https://api.github.com/users");

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        setUsers(data);

      } catch (error) {
        console.error("Error fetching users:", error);
      }
    }

    fetchUsers();

  }, []);

  return (
    <div>
      <h1>GitHub User Dashboard</h1>

      <div className="users-container">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default App;