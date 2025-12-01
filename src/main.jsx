import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import App from './App.jsx'
import ClothingProvider from './providers/ClothingProvider.jsx'
import { BrowserRouter } from 'react-router'
import CommentProvider from './providers/CommentsProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClothingProvider>
      <CommentProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </CommentProvider>
    </ClothingProvider>
  </StrictMode>,
)
