import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Cashier from './Cashier.jsx'
import QRGenerator from './QRGenerator.jsx'
import AdminMenu from './AdminMenu.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/cashier" element={<Cashier />} />
        <Route path="/qr" element={<QRGenerator />} />
        <Route path="/admin" element={<AdminMenu />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)