import { crisisLine, edLines, emergency } from '../../data/helplines.js'

function Help() {
  return (
    <section className="help" id="help">
      <div className="container">
        <h2>Need help now?</h2>
        <div className="help__grid">
          <div className="card">
            <h4>Call or text 988</h4>
            <p>Suicide & Crisis Lifeline, any time, day or night.</p>
            <div className="help__actions">
              <a href={crisisLine.call} className="help__link">Call 988</a>
              <a href={crisisLine.text} className="help__link">Text 988</a>
            </div>
          </div>
          <div className="card">
            <h4>Eating disorder helpline</h4>
            <p>Open on weekdays.</p>
            <ul className="help__lines">
              {edLines.map((line) => (
                <li key={line.number}>
                  <span className="help__name">{line.name}</span>
                  <a href={line.call} className="help__link">{line.number}</a>
                  <span className="help__hours">{line.hours}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h4>In an emergency</h4>
            <p>
              <a href={emergency.call} className="help__link">Call 911</a>,
              {' '}or go to your nearest emergency room.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Help
