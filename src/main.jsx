import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import LandingPage from './pages/LandingPage.jsx'
import WashingtonForPresident from './pages/WashingtonForPresident.jsx'
import ContactPage from './pages/ContactPage.jsx'
import CreateAccountPage from './pages/CreateAccountPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/washington-for-president" element={<WashingtonForPresident />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/createaccount" element={<CreateAccountPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
