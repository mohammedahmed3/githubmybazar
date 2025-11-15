import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx'
import './assets/styles/globals.css';
import { AuthProvider } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
      <BrowserRouter>
        <App />    
      </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  </StrictMode>,
)
