export default function Hero() {
  return (
    <header className="hero">
      <div className="arch" />
      <div className="wrap hero-inner">
        <span className="eyebrow">Full Stack Developer · Aurangabad, India</span>
        <h1>Jagruti Jadhav</h1>
        <p className="role">Python / FastAPI · Laravel · React.js · MySQL · MongoDB</p>
        <p className="tagline">
          I build the connective tissue between systems — APIs that sync calendars
          across time zones, payment flows that don't fail quietly, and dashboards
          that turn 700+ raw data feeds into something a person can actually read.
        </p>
        <div className="hero-links">
          <a href="mailto:jagrutijadhav.work@gmail.com">Email</a>
          <a href="https://linkedin.com/in/jagruti-jadhav-2b2b46214" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="tel:+919022884794">+91 90228 84794</a>
        </div>
      </div>
      <div className="scroll-cue">
        <span>SCROLL</span>
        <span className="line" />
      </div>
    </header>
  )
}
