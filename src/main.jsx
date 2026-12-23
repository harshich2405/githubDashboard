import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from "./context/ThemeContext.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
// ThemeProviders wraps the entire application, allowing any component within the app to access the theme context. This enables consistent theming across the application, as components can consume the theme state and toggle function provided by ThemeProvider.