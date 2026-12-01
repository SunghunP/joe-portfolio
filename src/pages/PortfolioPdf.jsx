import { useEffect } from 'react';
import { projects } from '../data/projects';
import { skills } from '../data/skills';
import { email, socialLinks } from '../data/social';
import profilePhoto from '../assets/images/profile.jpg';
import churnImg from '../assets/images/churn/action_dashboard.png';
import phoImg from '../assets/images/pho/sales_heatmap.png';
import waImg from '../assets/images/wa/shapemap_average_cost_of_analyst.png';

// Printable portfolio (top 3 projects). Generate the PDF with `npm run pdf`.
const SITE_URL = 'https://sunghunp.github.io/joe-portfolio'

const TOP_PROJECTS = [
  { slug: 'customer-churn-analysis', image: churnImg },
  { slug: 'pho-restaurant-analysis', image: phoImg },
  { slug: 'wa-labor-cost', image: waImg },
]

const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export default function PortfolioPdf() {
  // Always print in the light palette, then put the visitor's theme back
  useEffect(() => {
    const root = document.documentElement
    const previous = root.dataset.theme
    root.dataset.theme = 'light'
    document.title = 'Joe Park - Portfolio'
    return () => {
      if (previous) root.dataset.theme = previous
    }
  }, [])

  const top = TOP_PROJECTS.map(({ slug, image }) => ({
    ...projects.find((p) => p.slug === slug),
    image,
  }))

  return (
    <main className="pdf-page mx-auto max-w-[8.5in] bg-white px-[0.5in] py-[0.5in] text-ink">
      <style>{`
        @page { size: letter; margin: 0.45in; }
        @media print {
          .pdf-page { padding: 0 !important; max-width: none !important; }
        }
        html, body { background: #fff !important; }
        .pdf-page { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        .pdf-avoid-break { break-inside: avoid; }
        .pdf-break-before { break-before: page; }
      `}</style>

      <header className="flex items-center gap-6 border-b-2 border-primary pb-5">
        <img src={profilePhoto} alt="" className="h-24 w-24 shrink-0 rounded-2xl object-cover" />
        <div className="min-w-0">
          <h1 className="text-3xl font-extrabold tracking-tight">Joe Park</h1>
          <p className="text-base font-semibold text-primary">SQL | Power BI | Analytics</p>
          <p className="mt-1 text-sm text-muted">
            Open to analyst roles | Seattle, WA &amp; Remote
          </p>
          <p className="mt-1 flex flex-wrap gap-x-3 text-sm text-muted">
            <a href={`mailto:${email}`}>{email}</a>
            <span>206-393-7479</span>
            <a href={SITE_URL}>{bare(SITE_URL)}</a>
          </p>
          <p className="flex flex-wrap gap-x-3 text-sm text-muted">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href}>{bare(link.href).replace(/\?.*$/, '')}</a>
            ))}
          </p>
        </div>
      </header>

      <section className="mt-5">
        <p className="text-sm leading-relaxed text-muted">
          3+ years in data operations and QA, paired with SQL and Power BI skills built through Google's Data
          Analytics Certificate and my own project work.
        </p>
        <p className="mt-3 text-sm">
          <b className="text-ink">Skills: </b>
          <span className="text-muted">
            {skills.map((s) => (s.chips.length ? `${s.name} (${s.chips.join(', ')})` : s.name)).join(' · ')}
          </span>
        </p>
      </section>

      <h2 className="mt-6 text-xl font-extrabold tracking-tight text-primary">Projects</h2>

      {top.map((project, i) => (
        <article
          key={project.slug}
          className={`mt-4 ${i > 0 ? 'pdf-break-before pt-1' : ''}`}
        >
          <h3 className="text-lg font-bold leading-snug">{project.title}</h3>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary">
            {project.tags.join(' · ')}
          </p>

          <div className="pdf-avoid-break mt-3 rounded-lg border border-border bg-card p-3">
            <p className="text-sm">
              <b className="text-ink">Finding: </b>
              <span className="text-ink">{project.finding}</span>
            </p>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

          <img
            src={project.image}
            alt=""
            className={`pdf-avoid-break mt-3 w-full rounded-lg border border-border object-contain ${i === 0 ? 'max-h-[3in]' : 'max-h-[4.6in]'}`}
          />

          <p className="mt-2 text-xs text-muted">
            <b className="text-ink">Case study: </b>
            <a href={`${SITE_URL}${project.caseStudyUrl}`} className="text-primary">
              {bare(`${SITE_URL}${project.caseStudyUrl}`)}
            </a>
          </p>
          <p className="mt-0.5 flex flex-wrap gap-x-4 text-xs text-muted">
            <span>
              <b className="text-ink">Code: </b>
              <a href={project.repoUrl} className="text-primary">{bare(project.repoUrl)}</a>
            </span>
            {project.dashboardUrl && (
              <span>
                <b className="text-ink">Dashboard: </b>
                <a href={project.dashboardUrl} className="text-primary">Tableau Public</a>
              </span>
            )}
            {project.mediumUrl && (
              <span>
                <b className="text-ink">Write-up: </b>
                <a href={project.mediumUrl} className="text-primary">Medium</a>
              </span>
            )}
          </p>
        </article>
      ))}
    </main>
  )
}
