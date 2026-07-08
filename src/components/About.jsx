import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section id="about" className="wrap">
      <div className="divider"><span className="eyebrow">01 — Profile</span></div>
      <Reveal>
        <p className="lede">
          Production experience designing, building, and deploying <em>scalable web
          applications</em> for USA-based clients — comfortable end to end, from
          responsive React front ends to server infrastructure.
        </p>
        <p className="sub">
          Builds RESTful APIs across Python/FastAPI and PHP/Laravel back ends, with
          hands-on ownership of database design (MySQL, MongoDB), third-party
          integrations, application security, and performance troubleshooting.
          Experienced collaborating directly with designers, product stakeholders,
          and cross-functional teams to ship production-grade software.
        </p>
      </Reveal>
    </section>
  )
}
