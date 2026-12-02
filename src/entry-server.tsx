import { renderToString } from 'react-dom/server'
import { App, type PageKey } from './App'
import { SITE_URL, jobs, brand, type Job } from './data/content'

type Route = { page: PageKey; slug?: string; path: string; sitemapExclude?: boolean }

export function render(page: PageKey, slug?: string) {
  const html = renderToString(<App page={page} slug={slug} />)
  return { html }
}

const ORG = {
  '@context': 'https://schema.org',
  '@type': 'EmploymentAgency',
  name: 'Doctor Hiring',
  url: `${SITE_URL}/`,
  description:
    'توظيف طبي للأطباء والكوادر الطبية في المملكة العربية السعودية ودول الخليج',
  inLanguage: 'ar',
  areaServed: ['SA', 'QA', 'AE', 'KW', 'BH', 'OM'],
  knowsAbout: ['توظيف الأطباء', 'تصنيف الهيئة السعودية للتخصصات الصحية', 'الداتا فلو'],
}

const ORG_SAMEAS = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Doctor Hiring',
  url: `${SITE_URL}/`,
  sameAs: ['https://whatsapp.com/channel/0029VauERKt3AzNKI8vpLT3U'],
}

export function headFor(route: Route) {
  const base = `${SITE_URL}${route.path}`
  if (route.page === 'job' && route.slug) {
    const job = jobs.find((j) => j.slug === route.slug)
    const place = (j: Job) => j.titleSuffix ?? j.city
    if (job && (job.status ?? 'open') !== 'open') {
      const label = `${job.title}${place(job) ? ` - ${place(job)}` : ''}`
      return {
        title: `${label} | Doctor Hiring`,
        description: `${label}. التقديم متوقف مؤقتًا على هذا الطلب.`,
        canonical: base,
        extra: '',
      }
    }
    if (job) {
      const label = `${job.title}${place(job) ? ` - ${place(job)}` : ''}`
      const title = `${label} | Doctor Hiring`
      const description = `${label}. طلب معلن عبر Doctor Hiring. قدّم عبر واتساب.`
      const jsonld = {
        '@context': 'https://schema.org',
        '@type': 'JobPosting',
        title: label,
        description: `<p>${job.summary}</p>${job.fields
          .map((f) => `<p>${f.k}: ${f.v}</p>`)
          .join('')}${(job.bullets ?? []).map((b) => `<p>${b}</p>`).join('')}`,
        identifier: { '@type': 'PropertyValue', name: 'Doctor Hiring', value: job.slug },
        datePosted: '2026-11-30',
        hiringOrganization: { '@type': 'Organization', name: 'confidential' },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressCountry: job.country === 'قطر' ? 'QA' : 'SA',
            ...(job.city ? { addressLocality: job.city } : {}),
          },
        },
        directApply: false,
        url: base,
        inLanguage: 'ar',
        ...(job.employmentType ? { employmentType: job.employmentType } : {}),
      }
      return {
        title,
        description,
        canonical: base,
        extra: `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>`,
      }
    }
  }

  if (route.page === 'jobs') {
    return {
      title: 'الطلبات المعلنة | Doctor Hiring',
      description:
        'كل الطلبات الطبية المعلنة حاليًا في السعودية وقطر: أسنان، جلدية، عناية مركزة، أشعة وتمريض، مع حالة كل طلب وطريقة التقديم.',
      canonical: `${SITE_URL}/jobs/`,
      extra: '',
    }
  }

  if (route.page === 'institutions') {
    return {
      title: 'للمؤسسات الطبية | Doctor Hiring',
      description:
        'توفير أطباء وتمريض وفنيين للمجمعات والمستشفيات في السعودية والخليج: كل التخصصات والدرجات، مع توضيح حالة التصنيف والترخيص لكل مرشح قبل الترشيح.',
      canonical: `${SITE_URL}/institutions/`,
      extra: '',
    }
  }

  if (route.page === 'concepts') {
    return {
      title: 'تصورات التصميم | Doctor Hiring',
      description: 'ثلاثة تصورات بصرية للواجهة نفسها — مراجعة تصميم داخلية.',
      canonical: `${SITE_URL}/concepts/`,
      extra: '<meta name="robots" content="noindex, follow">',
    }
  }

  return {
    title: 'Doctor Hiring | توظيف طبي للسعودية والخليج',
    description:
      'توظيف طبي للمملكة العربية السعودية ودول الخليج: الطلبات الحالية، الترخيص والتصنيف، البرومتريك، داتا فلو، السفر والتأشيرات.',
    canonical: `${SITE_URL}/`,
    extra: `<script type="application/ld+json">${JSON.stringify(ORG)}</script><script type="application/ld+json">${JSON.stringify(ORG_SAMEAS)}</script>`,
  }
}

export const routes: Route[] = [
  { page: 'home', path: '/' },
  ...jobs
    .filter((job) => job.slug)
    .map((job) => ({
      page: 'job' as PageKey,
      slug: job.slug,
      path: `/jobs/${job.slug}/`,
      sitemapExclude: (job.status ?? 'open') !== 'open',
    })),
  { page: 'jobs', path: '/jobs/' },
  { page: 'institutions', path: '/institutions/' },
  { page: 'concepts', path: '/concepts/' },
]

export const siteName = brand.name
