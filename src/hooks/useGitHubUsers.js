import { useState, useEffect, useRef } from "react";

function useGitHubUsers() {
  // Default GitHub users
  const [users, setUsers] = useState([]);

  // Search results
  const [searchResults, setSearchResults] = useState([]);

  // Independent loading states
  const [usersLoading, setUsersLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  // Independent error states
  const [usersError, setUsersError] = useState("");
  const [searchError, setSearchError] = useState("");

  // Separate controllers for default users and search requests
  const usersControllerRef = useRef(null);
  const searchControllerRef = useRef(null);

  // Fetch default GitHub users
  async function fetchDefaultUsers() {
    usersControllerRef.current?.abort();

    const controller = new AbortController();
    usersControllerRef.current = controller;

    setUsersLoading(true);
    setUsersError("");

    try {
      const response = await fetch(
        "https://api.github.com/users",
        {
          signal: controller.signal,
        }
      );

      if (!response.ok) {
        throw new Error(
          `Failed to fetch GitHub users (${response.status})`
        );
      }

      const data = await response.json();

      // Ignore cancelled or outdated requests
      if (
        controller.signal.aborted ||
        usersControllerRef.current !== controller
      ) {
        return;
      }

      setUsers(data);
    } catch (error) {
      // Ignore intentionally cancelled or outdated requests
      if (
        error.name === "AbortError" ||
        usersControllerRef.current !== controller
      ) {
        return;
      }

      console.error("Failed to fetch default users:", error);

      setUsersError(
        error instanceof TypeError
          ? "Unable to connect to GitHub. Check your internet connection."
          : error.message
      );

      setUsers([]);
    } finally {
      // Only the latest request can update loading state
      if (usersControllerRef.current === controller) {
        usersControllerRef.current = null;
        setUsersLoading(false);
      }
    }
  }

  // Search GitHub users
  async function searchUsers(query) {
    // Handle empty or whitespace-only search queries
    if (!query?.trim()) {
      searchControllerRef.current?.abort();
      searchControllerRef.current = null;

      setSearchResults([]);
      setSearchError("");
      setSearchLoading(false);

      return;
    }

    // Cancel the previous search request
    searchControllerRef.current?.abort();

    const controller = new AbortController();
    searchControllerRef.current = controller;

    setSearchLoading(true);
    setSearchError("");

    try {
      const response = await fetch(
        `https://api.github.com/search/users?q=${encodeURIComponent(query.trim())}`,
        {
          signal: controller.signal,
        }
      );

      if (!response.ok) {
        if (response.status === 403 || response.status === 429) {
          throw new Error(
            "GitHub API rate limit reached. Please try again later."
          );
        }

        if (response.status >= 500) {
          throw new Error(
            "GitHub server is temporarily unavailable."
          );
        }

        throw new Error(
          `Search request failed (${response.status}).`
        );
      }

      const data = await response.json();

      // Ignore cancelled or outdated requests
      if (
        controller.signal.aborted ||
        searchControllerRef.current !== controller
      ) {
        return;
      }

      setSearchResults(data.items);
    } catch (error) {
      // Ignore intentionally cancelled or outdated requests
      if (
        error.name === "AbortError" ||
        searchControllerRef.current !== controller
      ) {
        return;
      }

      console.error("GitHub search failed:", error);

      setSearchError(
        error instanceof TypeError
          ? "Unable to connect to GitHub. Check your internet connection."
          : error.message
      );

      setSearchResults([]);
    } finally {
      // Only the latest request can update loading state
      if (searchControllerRef.current === controller) {
        searchControllerRef.current = null;
        setSearchLoading(false);
      }
    }
  }

  // Fetch default users when the hook mounts
  useEffect(() => {
    fetchDefaultUsers();

    // Cancel outstanding requests when the hook unmounts
    return () => {
      usersControllerRef.current?.abort();
      searchControllerRef.current?.abort();
    };
  }, []);

  // Expose state and functions to components
  return {
    users,
    searchResults,
    usersLoading,
    searchLoading,
    usersError,
    searchError,
    fetchDefaultUsers,
    searchUsers,
  };
}

export default useGitHubUsers;