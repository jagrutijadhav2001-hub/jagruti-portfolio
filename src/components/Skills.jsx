import Reveal from './Reveal.jsx'

const categories = [
  { label: 'Front-end', items: ['JavaScript (ES6+)', 'React.js', 'Tailwind / Bootstrap', 'REST API Integration'] },
  { label: 'Back-end', items: ['Python / FastAPI', 'PHP / Laravel', 'Celery (async pipelines)', 'Webhooks / microservices'] },
  { label: 'Databases', items: ['MySQL', 'MongoDB', 'Query & schema optimization'] },
  { label: 'Cloud & DevOps', items: ['DigitalOcean / Plesk', 'Git / GitLab / GitHub', 'CI-style deployment', 'SSL / server maintenance'] },
  { label: 'Integrations', items: ['Stripe', 'Google Calendar · Outlook Graph API', 'Zoom API · Cisco SSE APIs', 'Power Automate / Zapier', 'WooCommerce · Mailchimp'] },
]

export default function Skills() {
  return (
    <section id="skills" className="wrap">
      <div className="divider"><span className="eyebrow">03 — Stack</span></div>
      <Reveal>
        <div className="skill-grid">
          {categories.map((cat) => (
            <div className="skill-cat" key={cat.label}>
              <span className="eyebrow">{cat.label}</span>
              <ul>
                {cat.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
