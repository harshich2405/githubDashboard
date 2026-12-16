# GitHub User Dashboard
A React application that fetches and displays GitHub users using the GitHub REST API.

## Feature
- Fetch and display GitHub users
- Search GitHub accounts by username
- Display loading spinner during API requests
- Handle API and network errors
- Add and remove favorite users
- Prevent duplicate favorites
- Automatically focus the search input

## Technologies Used
- React
- JavaScript
- Vite
- CSS
- Git and GitHub
- GitHub REST API

## React Concepts Implemented
- useState for state management
- useEffect for API fetching and side effects
- useRef for input autofocus and request tracking
- Async/await and try/catch
- Props for parent-to-child communication
- Callback functions for child-to-parent communication
- Conditional rendering
- Array methods: map(), some(), filter()

## API Endpoints
Default GitHub users:
https://api.github.com/users
Search GitHub users:
https://api.github.com/search/users?q=username

## Installation
1. Clone the repository:
   git clone https://github.com/harshich2405/githubDashboard.git
2. Navigate into the project:
   cd githubDashboard
3. Install dependencies:
   npm install
4. Start the development server:
   npm run dev

## Notes
- Favorites are stored in React state and reset when the page refreshes.
- GitHub API rate limits may apply to unauthenticated requests.

## Author
Sai Harshitha