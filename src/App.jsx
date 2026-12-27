import { useState, useEffect, useRef, useContext} from "react";
import UserCard from "./components/UserCard";
import SearchBar from "./components/SearchBar";
import Favorites from "./components/Favorites";
import ThemeToggle from "./components/ThemeToggle";
import { ThemeContext } from "./context/ThemeContext";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState([]);
  const { theme } = useContext(ThemeContext);

  // Function to add a user to the favorites list, ensuring no duplicates are added. If the user is not already in the list, it adds them; otherwise, it leaves the list unchanged.
  function addFavorite(user) {
    setFavorites((prevFavorites) => {
      //some() checks if the user is already in the favorites list by comparing their id. If the user is found, it returns the previous favorites list unchanged. If not, it adds the new user to the list.
      const alreadyExists = prevFavorites.some(
        (fav) => fav.id === user.id
      );
      //prevents duplicates and returns the prev favourite list 
      if (alreadyExists) {
        return prevFavorites;
      }
      //helps add new user to favourite list after checking if it already exists in the list. If not, it adds the new user to the list and returns the updated list.
      return [...prevFavorites, user];
    });
  }

  function removeFavorite(userId) {
    setFavorites((prevFavorites) =>
      prevFavorites.filter((fav) => fav.id !== userId)
    );
  }


  const controllerRef = useRef(null);
  async function fetchUsers(query = "") {
    //cancles the previous request if a new one is made before it completes.If a previous request is still active, we cancel it.
    if (controllerRef.current) {
      controllerRef.current.abort();
    }
    //creates a new AbortController for the new request.Each request gets its own controller.
    const controller = new AbortController();
    //stores the controller in the ref so it can be accessed later
    controllerRef.current = controller; //We save it so the next search can cancel this request.

    setLoading(true);
    setError("");

    try {
      let url;

      if (query) {
        url = `https://api.github.com/search/users?q=${encodeURIComponent(query)}`;
      } else {
        url = "https://api.github.com/users";
      }

      const response = await fetch(url, { signal: controller.signal }); //This connects the request to the controller.

      if (!response.ok) {
        if (response.status === 403 || response.status === 429) {
          throw new Error(
            "GitHub API request limit reached or access denied. Please try again later."
          );
        }     
        if (response.status >= 500) {
          throw new Error(
            "GitHub server is temporarily unavailable. Please try again later."
          );
        }
        throw new Error(`GitHub request failed (${response.status}).`);
      }

      const data = await response.json();

      //checks if the request was aborted before updating the state
      if (controller.signal.aborted) {
        return;
      }

      if (query) {
        setUsers(data.items);
      } else {
        setUsers(data);
      }

    }

    catch (error) {
      //Ignore AbortError but log it to the console for debugging purposes. 
      if (error.name === "AbortError") {
        console.log("Fetch aborted");
        return;
      }
      console.error("Error fetching users:", error);
      if (error instanceof TypeError) {
        setError(
          "Unable to connect to GitHub. Please check your internet connection."
        );
      }
      else {
        setError(error.message);
      }
      setUsers([]);
    } 

    finally {
      //protects the loading state from being set to false if the request was aborted and a new request is still in progress.
      if (controllerRef.current === controller) {
        controllerRef.current = null;
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    fetchUsers();
    //cleanup function to abort any ongoing fetch request when the component unmounts. This prevents memory leaks and ensures that no state updates occur after the component has been removed from the DOM.
    return () => {
      controllerRef.current?.abort();
    };
  }, []);


  return (
    <div className="app" data-theme={theme}>
      <h1>GitHub User Dashboard</h1>
      
      <div className="dashboard-controls">  
        <ThemeToggle />
        <p>Favorites: {favorites.length}</p>
      </div>

      <SearchBar onSearch={fetchUsers} />

      {loading && (
        <div className="loading-container" role="status">
          <div className="spinner" aria-hidden="true"></div>
          <p>Loading GitHub users...</p>
        </div>
      )}

      {error && (
        <div className="error-message" role="alert">
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && users.length === 0 && (
        <p>No users found.</p>
      )}

      <div className="users-container">
        {!loading &&
          users.map((user) => (
            <UserCard 
              key={user.id} 
              user={user}
              onAddFavorite={addFavorite}
              onRemoveFavorite={removeFavorite}
              isFavorite={favorites.some((fav) => fav.id === user.id)}
            /> // This line maps over the users array and renders a UserCard component for each user.
          ))}
      </div>

      <div>
        <Favorites
          favorites={favorites}
          onRemoveFavorite={removeFavorite}
        />
      </div>
    </div>
  );
}

export default App;