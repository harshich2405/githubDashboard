import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import DashboardPage from "./pages/DashboardPage";
import UsersPage from "./pages/UsersPage";
import FavoritesPage from "./pages/FavoritesPage";
import useGitHubUsers from "./hooks/useGitHubUsers";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";

function App() {
  const {
    users,
    searchResults,
    query,
    setQuery,
    hasSearched,
    usersLoading,
    searchLoading,
    usersError,
    searchError,
    searchUsers,
  } = useGitHubUsers();

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route
          index
          element={
            <DashboardPage
              users={searchResults}
              loading={searchLoading}
              error={searchError}
              query={query}
              setQuery={setQuery}
              hasSearched={hasSearched}
              onSearch={searchUsers}
            />
          }
        />

        <Route
          path="users"
          element={
            <UsersPage
              users={users}
              loading={usersLoading}
              error={usersError}
            />
          }
        />

        <Route
          path="favorites"
          element={<FavoritesPage />}
        />
      </Route>

      <Route 
        path="*" 
        element={<NotFoundPage />} 
      />
      
    </Routes>
  );
}

export default App;