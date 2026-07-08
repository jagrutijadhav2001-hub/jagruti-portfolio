import Reveal from './Reveal.jsx'

export default function EducationAwards() {
  return (
    <section id="education" className="wrap">
      <div className="divider"><span className="eyebrow">05 — Education &amp; Awards</span></div>
      <Reveal>
        <div className="two-col">
          <div>
            <div className="ed-item">
              <div className="deg">B.Tech, Computer Science &amp; Engineering</div>
              <div className="school">CSMSS Engineering, Aurangabad (DBATU) · 2019–2022 · 8.9 CGPA</div>
            </div>
            <div className="ed-item">
              <div className="deg">Diploma, Computer Engineering</div>
              <div className="school">CSMSS Polytechnic, Aurangabad (MSBTE) · 2016–2019 · 80% · Silver Medal</div>
            </div>
          </div>
          <div>
            <div className="ed-item">
              <div className="deg">Silver Medal — Diploma (MSBTE)</div>
              <div className="school">Second-highest academic score in batch</div>
            </div>
            <div className="ed-item">
              <div className="deg">First Prize — College Drama Competition</div>
              <div className="school">Directed and led the production at the annual college gathering</div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
