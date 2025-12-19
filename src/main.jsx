import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { MyProvider } from './stores/provider';

import { BrowserRouter } from "react-router-dom"; // ← importante

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MyProvider>
    <BrowserRouter>       
    <App />
    </BrowserRouter>
    </MyProvider>
  </StrictMode>
)
