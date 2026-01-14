import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from './component/AuthContext.jsx'
import { CartProvider } from './component/CartContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        
    <App />
      </CartProvider>

    </AuthProvider>
  </StrictMode>,
)
