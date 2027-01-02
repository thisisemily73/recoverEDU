import Hero from '../components/Home/Hero.jsx'
import Help from '../components/Home/Help.jsx'
import Learn from '../components/Home/Learn.jsx'
import '../styles/pages/Landing.css'

function Landing() {
  return (
    <div className="landing">
      <Hero />
      <Help />
      <Learn />
    </div>
  )
}

export default Landing
