import { Home } from './pages/Home'
import { JobPage } from './pages/Job'
import { Concepts } from './pages/Concepts'
import { Institutions } from './pages/Institutions'
import { Jobs } from './pages/Jobs'
import { jobs } from './data/content'

export type PageKey = 'home' | 'job' | 'jobs' | 'concepts' | 'institutions'

export function App({ page, slug }: { page?: PageKey; slug?: string }) {
  const el = typeof document !== 'undefined' ? document.getElementById('root') : null
  const key = page ?? ((el?.dataset.page as PageKey | undefined) ?? 'home')
  const activeSlug = slug ?? el?.dataset.slug

  if (key === 'jobs') return <Jobs />
  if (key === 'concepts') return <Concepts />
  if (key === 'institutions') return <Institutions />
  if (key === 'job') {
    const job = jobs.find((item) => item.slug === activeSlug)
    if (job) return <JobPage job={job} />
    return <Home />
  }
  return <Home />
}
