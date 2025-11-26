import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import App from './App.jsx'
import ClothingProvider from './providers/ClothingProvider.jsx'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClothingProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ClothingProvider>
  </StrictMode>,
)
