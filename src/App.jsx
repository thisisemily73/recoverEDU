import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import HelpButton from './components/HelpButton.jsx'
import Landing from './pages/Landing.jsx'
import Garden from './pages/Garden.jsx'
import Guides from './pages/Guides.jsx'

function App() {
  const location = useLocation()

  // When a link has a #section in it (like the help button's /#help),
  // scroll to that section after the page shows.
  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    }
  }, [location])

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/garden" element={<Garden />} />
          <Route path="/learn" element={<Guides />} />
        </Routes>
      </main>
      <Footer />
      <HelpButton />
    </>
  )
}

export default App
