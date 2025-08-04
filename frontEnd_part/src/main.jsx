import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { UserProvider } from './contexts/UserContext.jsx'
import { ChatProvider } from './contexts/ChatContext.jsx'
export const server = import.meta.env.VITE_BACKEND_URL;   // server or backend api


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>
      <ChatProvider>
        <App />
      </ChatProvider>
    </UserProvider>
  </StrictMode>,
)
