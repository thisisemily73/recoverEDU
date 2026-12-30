import '../styles/pages/Garden.css'

function Garden() {
  return (
    <div className="garden">
      <section className="container">
        <h1>Garden</h1>
        <p>Intro text goes here.</p>
        <div className="garden__grid">
          <div className="note">Note text goes here.</div>
          <div className="note">Note text goes here.</div>
        </div>
      </section>
    </div>
  )
}

export default Garden
