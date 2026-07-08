import Reveal from './Reveal.jsx'

const items = [
  <>
    <strong>Resolved a 97% data-underreporting defect</strong> in a live enterprise
    system, correcting monthly SaaS usage figures from 2.32 GB to 83.92 GB and
    restoring accurate reporting for security-critical clients.
  </>,
  <>
    <strong>Architected the 'Use Case 0' Executive Summary pattern</strong> —
    volunteered for an unowned task and delivered a zero-duplication solution
    approved by the team lead.
  </>,
  <>
    <strong>Received direct client commendation</strong>, escalated to management,
    for resolving a critical SSL failure in a live 1:30 AM on-call session.
  </>,
]

export default function Achievements() {
  return (
    <section id="achievements" className="wrap">
      <div className="divider"><span className="eyebrow">04 — Key Achievements</span></div>
      <Reveal>
        <div className="achv">
          {items.map((content, i) => (
            <div className="achv-item" key={i}>{content}</div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
