import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ContextShare from './context/ContextShare.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
     <ContextShare>
      <GoogleOAuthProvider clientId='429376908891-bfe0b3rprv0jlsl776rhprttiavc3a95.apps.googleusercontent.com'> <App /></GoogleOAuthProvider>
     </ContextShare>
    </BrowserRouter>
  </StrictMode>,
)
