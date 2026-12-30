import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Landing from './pages/Landing.jsx'
import Garden from './pages/Garden.jsx'
import Guides from './pages/Guides.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/garden" element={<Garden />} />
          <Route path="/guides" element={<Guides />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
