import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Pillars from './pages/Pillars'
import UseCases from './pages/UseCases'
import Research from './pages/Research'
import Collaborate from './pages/Collaborate'
import Events from './pages/Events'
import ResponsibleAI from './pages/ResponsibleAI'
import Contact from './pages/Contact'
import { LanguageProvider } from './LanguageContext'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ScrollToTop />
        <div className="font-sans min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/pillars" element={<Pillars />} />
              <Route path="/use-cases" element={<UseCases />} />
              <Route path="/research" element={<Research />} />
              <Route path="/collaborate" element={<Collaborate />} />
              <Route path="/events" element={<Events />} />
              <Route path="/responsible-ai" element={<ResponsibleAI />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </BrowserRouter>
  )
}
