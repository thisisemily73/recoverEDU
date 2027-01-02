import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/Variables.css'
import './styles/Global.css'

// Page Stylesheets
import './styles/pages/Landing.css'
import './styles/pages/Garden.css'
import './styles/pages/Guides.css'


// Component Stylesheets
import './styles/components/Navbar.css'
import './styles/components/Hero.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
