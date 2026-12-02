import { ArrowLeft } from 'lucide-react'
import { ar2 } from '../../lib/num'
import { cn } from '../../lib/utils'
import { wa, type Job } from '../../data/content'

export function JobRow({ job, index }: { job: Job; index: number }) {
  const hasPage = Boolean(job.slug)
  const isOpen = (job.status ?? 'open') === 'open'
  const href = hasPage ? `/jobs/${job.slug}/` : wa(job.wa)
  const cta =
    job.cta ??
    (!isOpen ? 'تفاصيل الطلب' : hasPage ? 'تفاصيل الطلب والتقديم' : 'تواصل بخصوص هذا الطلب')
  const badge = !isOpen ? (job.status === 'closed' ? 'مغلق' : 'التقديم متوقف مؤقتًا') : job.badge

  return (
    <li className={cn('row', job.featured && 'row--featured', !isOpen && 'row--paused')}>
      <a
        className="row-link"
        href={href}
        {...(hasPage ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
      >
        <span className="row-idx">{ar2(index + 1)}</span>
        <div className="row-main">
          <div className="row-top">
            <span className="row-badge">{badge}</span>
            <span className="row-cat">{job.category}</span>
          </div>
          <h3 className="row-title">{job.title}</h3>
          <p className="row-sum">{job.summary}</p>
        </div>
        <ul className="row-meta row-side">
          {job.city ? <li>{job.city}</li> : null}
          <li>{job.country}</li>
          <li className="row-cta">{cta}</li>
        </ul>
        <span className="row-arrow" aria-hidden="true">
          <ArrowLeft size={18} strokeWidth={1.5} />
        </span>
      </a>
    </li>
  )
}
