import { ArrowLeft, ArrowUpLeft, MessageCircle } from 'lucide-react'
import { Button } from '../components/ui/button'
import { BlurFade } from '../components/magic/blur-fade'
import { Header } from '../components/site/Header'
import { Footer } from '../components/site/Footer'
import { ar2 } from '../lib/num'
import { brand, jobs, wa, type Job } from '../data/content'

export function JobPage({ job }: { job: Job }) {
  const others = jobs.filter((j) => j.slug && j.slug !== job.slug).slice(0, 3)
  const isOpen = (job.status ?? 'open') === 'open'
  const badge = isOpen ? job.badge : job.status === 'closed' ? 'مغلق' : 'التقديم متوقف مؤقتًا'

  return (
    <>
      <Header />
      <main id="content">
        <article className="wrap pb-4 pt-8 md:pt-12">
          <a
            href="/jobs/"
            className="inline-flex min-h-[44px] items-center gap-2 text-[0.82rem] text-muted transition-colors hover:text-gold"
          >
            <ArrowLeft size={15} strokeWidth={1.6} />
            كل الطلبات الحالية
          </a>

          <BlurFade>
            <div className="mt-5 grid gap-10 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-7">
                <span className="row-badge">{badge}</span>
                <span className="row-cat ms-3">{job.category}</span>
                <h1 className="display mt-3 max-w-[22ch]">
                  {job.title}
                  {job.city ? <span className="text-muted"> · {job.city}</span> : null}
                </h1>
                <span className="mt-5 block h-[2px] w-16 bg-gold" aria-hidden="true" />
                <p className="lead mt-5 max-w-[48ch]">{job.summary}</p>

                <dl className="fields mt-8">
                  {job.fields.map((field) => (
                    <div key={field.k} className="field-row">
                      <dt>{field.k}</dt>
                      <dd>{field.v}</dd>
                    </div>
                  ))}
                </dl>

                {job.bullets ? (
                  <ul className="bullets mt-6">
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <aside className="md:col-span-5">
                <div className="border border-line bg-paper-2 p-5 md:p-6">
                  <p className="font-display text-[0.98rem] font-semibold text-emerald">
                    {isOpen ? 'التقديم على هذا الطلب' : 'حالة الطلب'}
                  </p>
                  {!isOpen ? (
                    <>
                      <p className="mt-2 text-[0.85rem] leading-[1.85] text-ink-soft">
                        أوقفنا التقديم على هذا الطلب مؤقتًا ريثما نتأكد من تفاصيل الجهة. سنعيد فتح
                        التقديم هنا إذا تأكد الطلب.
                      </p>
                      <div className="mt-5 grid gap-2">
                        <Button asChild variant="line" size="block">
                          <a href="/jobs/">كل الطلبات الحالية</a>
                        </Button>
                      </div>
                      <hr className="hair my-5" />
                      <p className="text-[0.76rem] leading-[1.8] text-muted">
                        القرار النهائي للجهة المتعاقدة، ودورنا الإرشاد والتنسيق.
                      </p>
                    </>
                  ) : (
                    <>
                  <p className="mt-2 text-[0.85rem] leading-[1.85] text-ink-soft">
                    أرسل رسالة واتساب جاهزة: التخصص والدرجة، حالة الترخيص، المدينة الحالية، وأقرب
                    موعد للجاهزية. لا ترسل مستندات حساسة في أول رسالة.
                  </p>
                  <div className="mt-5 grid gap-2">
                    <Button asChild variant="solid" size="block">
                      <a href={wa(job.wa)} target="_blank" rel="noopener noreferrer">
                        <MessageCircle size={17} strokeWidth={1.7} />
                        قدّم عبر واتساب
                      </a>
                    </Button>
                    <Button asChild variant="line" size="block">
                      <a href="/jobs/">كل الطلبات الحالية</a>
                    </Button>
                  </div>
                  <hr className="hair my-5" />
                  <p className="text-[0.76rem] leading-[1.8] text-muted">
                    قبل أي ترشيح نتأكد معك أن الطلب ما يزال متاحًا. القرار النهائي للجهة المتعاقدة،
                    ودورنا الإرشاد والتنسيق.
                  </p>
                    </>
                  )}
                </div>

                <div className="mt-6">
                  <p className="kicker">طلبات أخرى</p>
                  <ul className="mt-2">
                    {others.map((other, i) => (
                      <li key={other.id}>
                        <a
                          href={`/jobs/${other.slug}/`}
                          className="flex items-center justify-between gap-3 border-b border-line py-3 text-[0.86rem] text-ink-soft transition-colors hover:text-gold"
                        >
                          <span className="flex items-baseline gap-3">
                            <span className="num text-[0.72rem] text-gold">{ar2(i + 1)}</span>
                            {other.title}
                          </span>
                          <ArrowUpLeft size={14} strokeWidth={1.6} className="shrink-0 text-gold" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </BlurFade>
        </article>
      </main>
      <Footer />
      {isOpen ? (
        <a className="fab" href={wa(job.wa)} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={18} strokeWidth={1.8} />
          قدّم عبر واتساب
        </a>
      ) : null}
      <span className="sr-only">{brand.name}</span>
    </>
  )
}
