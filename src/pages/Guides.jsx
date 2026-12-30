import '../styles/pages/Guides.css'

function Guides() {
  return (
    <div className="guides">
      <section className="container">
        <h1>Guides</h1>
        <p>Intro text goes here.</p>
        <div className="guides__grid">
          <div className="guide-tile">
            <h4>Guide title</h4>
            <p>Guide description.</p>
          </div>
          <div className="guide-tile">
            <h4>Guide title</h4>
            <p>Guide description.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Guides
