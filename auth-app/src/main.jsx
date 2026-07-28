import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { GoogleOAuthProvider } from "@react-oauth/google";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider
      clientId="31289139390-8dkesj3rchse4om35an85kki2tc4vg17.apps.googleusercontent.com"
    >
      <App />
    </GoogleOAuthProvider>

  </StrictMode>,
)
