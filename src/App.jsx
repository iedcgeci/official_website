import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Loader from './components/Loader'
import Home from './pages/Home'
import Events from './pages/Events'
import EventDetail from './pages/EventDetail'
import Startups from './pages/Startups'
import StartupDetail from './pages/StartupDetail'
import Team from './pages/Team'
import Stories from './pages/Stories'
import Dare2Develop from './pages/Dare2Develop'
import Seeds from './pages/Seeds'
import Contact from './pages/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)
  const location = useLocation()

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2600)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  const noFooter = []

  return (
    <>
      <Loader hidden={!loading} />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/startups" element={<Startups />} />
          <Route path="/startups/:id" element={<StartupDetail />} />
          <Route path="/team" element={<Team />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/dare2develop" element={<Dare2Develop />} />
          <Route path="/seeds" element={<Seeds />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      {!noFooter.includes(location.pathname) && <Footer />}
    </>
  )
}
