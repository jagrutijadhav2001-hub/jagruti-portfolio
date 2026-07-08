import { useEffect, useRef, useState } from 'react'
import { Shield, PhoneCall, Building2, Camera, Briefcase } from 'lucide-react'

const ICONS = { Shield, PhoneCall, Building2, Camera, Briefcase }

const nodes = [
  {
    id: 'role1',
    isHeader: true,
    role: 'Full Stack Web Developer',
    org: 'aPLS Web Development',
    dates: 'Apr 2025 – Present',
  },
  {
    id: 'cisco',
    icon: 'Shield',
    title: 'Cisco Secure Access Reporting Platform',
    stack: 'Python · FastAPI · Celery · Postman',
    points: [
      'Designed a multi-tenant security analytics platform integrating 15+ third-party APIs into KPI, heatmap, treemap, and trend-line visualizations.',
      'Traced a data-aggregation defect across API pagination and cross-day logic, correcting monthly reporting from 2.32 GB to 83.92 GB.',
      'Redesigned sequential API fetching into a parallelized architecture across 700+ app IDs using async Celery tasks.',
      "Architected a zero-duplication 'Use Case 0' Executive Summary pattern, approved by the team lead for its reusable design.",
      'Designed a Deployment Health Scoring system across 8 infrastructure components with backoff, rate limiting, and chunked fetch windows.',
    ],
  },
  {
    id: 'callerbot',
    icon: 'PhoneCall',
    title: 'Callerbot (callerbot.io)',
    stack: 'Laravel · React.js · MySQL · Stripe · Calendar/Zoom APIs',
    points: [
      'Built a scalable SaaS scheduling and AI-calling platform end-to-end — React front end, Laravel services, MySQL data models.',
      'Developed a full Stripe payment gateway with subscription management and automated payment-failure recovery.',
      'Built a super admin panel with role-based access control, user management, and exportable analytics.',
      'Designed node-based, multi-step AI calling workflows with conditional branching and webhook dispatch.',
      'Built Calendly-style scheduling integrating Google Calendar, Outlook (Graph API), and Zoom for real-time two-way sync and timezone handling.',
    ],
  },
  {
    id: 'goaicrm',
    icon: 'Building2',
    title: 'GOAiCRM (goaicrm.com)',
    stack: 'Laravel · Bootstrap · MySQL · MongoDB · DigitalOcean',
    points: [
      'Owned USA client communication independently — requirement gathering, sprint updates, bug triage, live demos.',
      'Built AI calling agent workflows for real estate outbound calling, including lead qualification and webhook-based booking.',
      'Debugged Stripe webhook handling to fix subscription data persistence, tracing the defect through payload parsing.',
      'Resolved a live SSL certificate failure on DigitalOcean/Plesk to restore HTTPS for a production client system.',
    ],
  },
  {
    id: 'bullseye',
    icon: 'Camera',
    title: 'Bullseye Drone Media',
    stack: 'WordPress · WooCommerce · Stripe',
    points: [
      'Led project coordination — task distribution, timelines, delivery — while setting up WooCommerce with Stripe integration and end-to-end testing.',
    ],
  },
  {
    id: 'role2',
    isHeader: true,
    icon: 'Briefcase',
    role: 'Web Developer Intern',
    org: 'aPLS Web Development',
    dates: 'Oct 2024 – Apr 2025',
    points: [
      'Owned USA client communication independently — requirement gathering, progress updates, bug reporting, live demos.',
      'Automated internal workflows using Jira Virtual Agent and built an internal chatbot for task management.',
    ],
  },
]

function ThreadNode({ node }) {
  const ref = useRef(null)
  const [lit, setLit] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setLit(true)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const Icon = node.icon ? ICONS[node.icon] : null

  return (
    <div className={`node ${lit ? 'lit' : ''}`} ref={ref}>
      <span className={`node-dot ${lit ? 'lit' : ''}`} />
      {node.isHeader ? (
        <div className="role-card">
          <div className="role-head">
            <h3>{node.role}</h3>
            <span className="role-dates">{node.dates}</span>
          </div>
          <div className="role-org">{node.org}</div>
          {node.points && (
            <div className="role-bullets">
              <ul>
                {node.points.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="proj-card">
          <div className="proj-head">
            {Icon && <Icon size={18} className="proj-icon" strokeWidth={1.75} />}
            <h4>{node.title}</h4>
          </div>
          <div className="stack-pills">
            {node.stack.split(' · ').map((s, i) => <span className="pill" key={i}>{s}</span>)}
          </div>
          <ul>
            {node.points.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </div>
      )}
    </div>
  )
}

export default function Experience() {
  const sectionRef = useRef(null)
  const [fillPct, setFillPct] = useState(0)

  useEffect(() => {
    function onScroll() {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const progressPx = vh * 0.5 - rect.top
      let pct = (progressPx / rect.height) * 100
      pct = Math.max(0, Math.min(100, pct))
      setFillPct(pct)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section id="experience" className="wrap">
      <div className="divider"><span className="eyebrow">02 — Experience</span></div>
      <div className="exp-wrap" ref={sectionRef}>
        <div className="thread-col">
          <div className="thread-track" />
          <div className="thread-fill" style={{ height: `${fillPct}%` }} />
        </div>
        <div>
          {nodes.map((node) => <ThreadNode key={node.id} node={node} />)}
        </div>
      </div>
    </section>
  )
}
