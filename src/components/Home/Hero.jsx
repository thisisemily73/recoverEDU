// Word collage (bad words crossed out, good words stay written)
const scraps = [
  { word: "size",   crossed: true, tone: "white",    x: 60,  y: 40,  tilt: -4 },
  { word: "weight", crossed: true, tone: "blush",    x: 300, y: 10,  tilt: 3 },
  { word: "brave",  tone: "white",    x: 40,  y: 200, tilt: 5 },
  { word: "funny",  tone: "blush",    x: 270, y: 230, tilt: -3 },
  { word: "kind",   tone: "lavender", x: 150, y: 390, tilt: -6 },
  { word: "yours.", tone: "white",    x: 320, y: 420, tilt: 4, accent: true },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__text">
          <p className="hero__brush">recover for you</p>

          <h1 className="hero__title">
            Your weight was never your{" "}
            <em className="hero__worth">
              worth.
              <svg className="hero__underline" viewBox="0 0 200 18" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 12C40 5 90 4 130 7S185 12 197 8" />
              </svg>
            </em>
          </h1>

          <p className="hero__intro">
            Honest, clear information about eating disorders and recovery, for teen
            girls and anyone who's been taught to shrink.
          </p>

          <div className="hero__buttons">
            <a href="#guides" className="hero__btn hero__btn--primary">
              Start learning <span aria-hidden="true">→</span>
            </a>
            <a href="#help" className="hero__btn hero__btn--outline">Get help now</a>
          </div>
        </div>

        <div className="hero__collage" aria-hidden="true">
          {scraps.map((s) => (
            <div
              key={s.word}
              className={`scrap scrap--${s.tone}${s.crossed ? " scrap--crossed" : ""}${s.accent ? " scrap--accent" : ""}`}
              style={{ "--x": `${s.x}px`, "--y": `${s.y}px`, "--tilt": `${s.tilt}deg` }}
            >
              <span>{s.word}</span>
            </div>
          ))}
          <p className="hero__arrow">not this → this</p>
        </div>
      </div>
    </section>
  );
}