import * as React from 'react'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import { Button } from '../components/ui/button'
import { BlurFade } from '../components/magic/blur-fade'
import { Header } from '../components/site/Header'
import { Footer } from '../components/site/Footer'
import { JobRow } from '../components/site/JobRow'
import { ar } from '../lib/num'
import {
  brand,
  jobCategories,
  jobs,
  openers,
  pausedNote,
  qatarNote,
  specialtyIndex,
  wa,
  type JobCategory,
  type SpecialtyKey,
} from '../data/content'

type Spec = SpecialtyKey | 'الكل'
type Country = 'الكل' | 'السعودية' | 'قطر' | 'الإمارات' | 'البحرين' | 'الكويت'
type Cat = JobCategory | 'الكل'

export function Jobs() {
  const [spec, setSpec] = React.useState<Spec>('الكل')
  const [country, setCountry] = React.useState<Country>('الكل')
  const [cat, setCat] = React.useState<Cat>('الكل')

  // A specialty picked on the home page arrives as ?spec=…
  React.useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('spec')
    if (!wanted) return
    const match = specialtyIndex.find((item) => item.key === wanted)
    if (match) setSpec(match.key as Spec)
  }, [])

  // Everything the page announces is derived from the single `status` field.
  const openJobs = jobs.filter((job) => (job.status ?? 'open') === 'open')
  const inactiveJobs = jobs.filter((job) => (job.status ?? 'open') !== 'open')

  const filtered = openJobs.filter(
    (job) =>
      (spec === 'الكل' || job.specialties.includes(spec)) &&
      (country === 'الكل' || job.country === country) &&
      (cat === 'الكل' || job.category === cat),
  )

  const specOptions = specialtyIndex.filter(
    (item) =>
      item.key === 'الكل' ||
      openJobs.some((job) => job.specialties.includes(item.key as SpecialtyKey)),
  )

  return (
    <>
      <Header />
      <main id="content">
        <section className="section" aria-labelledby="jobs-page-title">
          <div className="wrap">
            <BlurFade>
              <header className="sec-head">
                <div className="label">
                  <span className="num text-gold">الطلبات</span>
                  <span>
                    آخر تحديث {brand.updated} · {ar(openJobs.length)} طلبات معلنة
                  </span>
                </div>
                <h1 id="jobs-page-title" className="display max-w-[22ch]">
                  الطلبات المعلنة
                </h1>
                <p className="lead max-w-[58ch]">
                  كل الطلبات المتاحة الآن في السعودية وقطر، مع حالة كل طلب وطريقة التقديم. قبل أي
                  ترشيح نتأكد معك من أن الطلب ما يزال متاحًا.
                </p>
              </header>
            </BlurFade>

            <BlurFade delay={0.05}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="solid">
                  <a href={wa(openers.inquiry)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={17} strokeWidth={1.7} />
                    <span>أرسل تخصصك على واتساب</span>
                  </a>
                </Button>
                <Button asChild variant="line">
                  <a href="/institutions/">
                    <span>للمؤسسات الطبية</span>
                    <ArrowLeft size={17} strokeWidth={1.7} />
                  </a>
                </Button>
              </div>
            </BlurFade>
          </div>
        </section>

        <section className="section pt-0" id="jobs" aria-labelledby="jobs-list-title">
          <div className="wrap">
            <BlurFade>
              <div className="filters">
                <div className="filter-group" role="group" aria-label="حسب التخصص">
                  <span>حسب التخصص:</span>
                  {specOptions.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      className="chip"
                      data-active={spec === item.key}
                      aria-pressed={spec === item.key}
                      onClick={() => setSpec(item.key as Spec)}
                    >
                      {item.label}
                      <em>
                        {ar(
                          item.key === 'الكل'
                            ? openJobs.length
                            : openJobs.filter((job) =>
                                job.specialties.includes(item.key as SpecialtyKey),
                              ).length,
                        )}
                      </em>
                    </button>
                  ))}
                </div>

                <div className="filter-group" role="group" aria-label="حسب المكان">
                  <span>حسب المكان:</span>
                  {(['الكل', 'السعودية', 'قطر', 'الإمارات', 'البحرين', 'الكويت'] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      className="chip"
                      data-active={country === c}
                      aria-pressed={country === c}
                      onClick={() => setCountry(c)}
                    >
                      {c === 'الكل' ? 'كل الدول' : c}
                      <em>
                        {ar(
                          c === 'الكل'
                            ? openJobs.length
                            : openJobs.filter((j) => j.country === c).length,
                        )}
                      </em>
                    </button>
                  ))}
                </div>

                <div className="filter-group" role="group" aria-label="حسب التصنيف">
                  <span>حسب التصنيف:</span>
                  {(['الكل', ...jobCategories] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      className="chip"
                      data-active={cat === c}
                      aria-pressed={cat === c}
                      onClick={() => setCat(c)}
                    >
                      {c === 'الكل' ? 'كل التصنيفات' : c}
                      <em>
                        {ar(
                          c === 'الكل'
                            ? openJobs.length
                            : openJobs.filter((j) => j.category === c).length,
                        )}
                      </em>
                    </button>
                  ))}
                </div>
              </div>
            </BlurFade>

            {filtered.length > 0 ? (
              <ul className="register" aria-live="polite">
                {filtered.map((job, i) => (
                  <JobRow key={job.id} job={job} index={i} />
                ))}
              </ul>
            ) : (
              <div className="empty" aria-live="polite">
                <p>لا يوجد طلب معلن مطابق لهذا الاختيار الآن.</p>
                <p className="mt-1 text-[0.82rem]">
                  راسلنا على واتساب بتخصصك، ونخبرك أول ما يفتح طلب يناسبه.
                </p>
                <Button asChild variant="line" size="sm" className="mt-4">
                  <a
                    href={wa(openers.general(spec === 'الكل' ? 'تخصصي' : spec))}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    أبلغني بالطلبات الجديدة
                  </a>
                </Button>
              </div>
            )}

            {inactiveJobs.length > 0 ? (
              <div className="mt-8 border border-line bg-paper-2 p-5">
                <p className="kicker">طلبات متوقفة مؤقتًا</p>
                <ul className="register mt-3">
                  {inactiveJobs.map((job, i) => (
                    <JobRow key={job.id} job={job} index={i} />
                  ))}
                </ul>
              </div>
            ) : null}

            <p className="mt-4 text-[0.8rem] text-muted">
              <span className="font-display font-semibold text-ink-soft">مؤجل حاليًا:</span>{' '}
              {pausedNote}
            </p>

            <div className="mt-8 grid gap-5 border border-line bg-[color-mix(in_srgb,var(--color-emerald)_4%,transparent)] p-5 md:grid-cols-12 md:items-center md:p-6">
              <div className="md:col-span-8">
                <p className="kicker">{qatarNote.title}</p>
                <p className="mt-2 text-[0.88rem] leading-[1.9] text-ink-soft">{qatarNote.body}</p>
              </div>
              <div className="md:col-span-4 md:text-end">
                <Button asChild variant="line">
                  <a href={wa(qatarNote.wa)} target="_blank" rel="noopener noreferrer">
                    {qatarNote.cta}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <a className="fab" href={wa()} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={18} strokeWidth={1.8} />
        واتساب
      </a>
    </>
  )
}
