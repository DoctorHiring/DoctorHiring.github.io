import { ArrowUpLeft, MessageCircle } from 'lucide-react'
import { Button } from '../components/ui/button'
import { BlurFade } from '../components/magic/blur-fade'
import { Header } from '../components/site/Header'
import { Footer } from '../components/site/Footer'
import { ar, ar2 } from '../lib/num'
import { arWord } from '../data/content'
import { institutions as inst, jobs, wa, type TalentRow } from '../data/content'

function SecHead({
  no,
  kicker,
  title,
  sub,
  id,
}: {
  no: string
  kicker: string
  title: string
  sub?: string
  id: string
}) {
  return (
    <header className="sec-head">
      <div className="label">
        <span className="num text-gold">{no}</span>
        <span>{kicker}</span>
      </div>
      <h2 id={id} className="display-sm max-w-[26ch]">
        {title}
      </h2>
      {sub ? <p className="lead max-w-[58ch]">{sub}</p> : null}
    </header>
  )
}

type RosterBlock = {
  no: string
  count?: number
  kicker: string
  title: string
  sub: string
  columns: string[]
  showNationality?: boolean
  alert?: string
  rows: TalentRow[]
  notes: string[]
  rowCta: string
  rowOpener: (row: TalentRow) => string
  cta: string
}

function countLabel(n: number) {
  if (n === 1) return 'ملف واحد جاهز'
  if (n === 2) return 'ملفان جاهزان'
  if (n <= 10) return `${ar(n)} ملفات جاهزة`
  return `${ar(n)} ملفًا جاهزًا`
}

function RosterSection({ block, id }: { block: RosterBlock; id: string }) {
  return (
    <section className="section" aria-labelledby={id}>
      <div className="wrap">
        <BlurFade>
          <SecHead id={id} no={block.no} kicker={block.kicker} title={block.title} sub={block.sub} />
          <p className="talent-count">
            {countLabel(block.count ?? block.rows.length)} · كل ملف بكود
          </p>
        </BlurFade>

        <BlurFade delay={0.05}>
          <div
            className={`talent${block.showNationality ? ' talent--nat' : ''}`}
            role="table"
            aria-label={block.title}
            data-clarity-mask="true"
          >
            <div className="talent-head" role="row">
              {block.columns.map((col, i) => (
                <span key={`${col}-${i}`} role="columnheader">
                  {col}
                </span>
              ))}
            </div>
            {block.rows.map((row) => (
              <div className="talent-row" role="row" key={row.code}>
                <span className="talent-code" role="cell">
                  <span dir="ltr">{row.code}</span>
                </span>
                <span className="talent-spec" role="cell">
                  {row.spec}
                  {row.years ? <span className="talent-years">{row.years}</span> : null}
                </span>
                <span className="talent-grade" role="cell">
                  {row.grade}
                </span>
                <span className="talent-city" role="cell">
                  {row.city}
                </span>
                {block.showNationality ? (
                  <span
                    className={`talent-nat${row.nationality && row.nationality !== 'غير مذكورة' ? '' : ' is-unknown'}`}
                    role="cell"
                  >
                    {row.nationality ?? 'غير مذكورة'}
                    {row.visaFlag ? (
                      <span className="talent-visa">تأشيرة العمل غير متاحة</span>
                    ) : null}
                  </span>
                ) : null}
                <span className="talent-ready" role="cell">
                  {row.ready}
                </span>
                <span className="talent-cta" role="cell">
                  <Button asChild variant="line" size="sm">
                    <a
                      href={wa(block.rowOpener(row))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`تواصل بخصوص الملف ${row.code} — ${row.spec} في ${row.city}`}
                    >
                      <MessageCircle size={15} strokeWidth={1.7} />
                      {block.rowCta}
                    </a>
                  </Button>
                </span>
              </div>
            ))}
          </div>
        </BlurFade>

        <BlurFade delay={0.08}>
          {block.alert ? (
            <p className="talent-alert" role="note">
              <span aria-hidden="true">!</span>
              {block.alert}
            </p>
          ) : null}
          <ul className="bullets mt-6">
            {block.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button asChild variant="solid">
              <a href={wa(inst.opener)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={17} strokeWidth={1.7} />
                {block.cta}
              </a>
            </Button>
            <Button asChild variant="line">
              <a href="/jobs/">الطلبات المفتوحة الآن</a>
            </Button>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}

export function Institutions() {
  const openJobs = jobs.filter((job) => (job.status ?? 'open') === 'open').slice(0, 6)

  return (
    <>
      <Header />
      <main id="content">
        <section className="section pb-0" aria-labelledby="inst-title">
          <div className="wrap">
            <BlurFade>
              <p className="kicker">{inst.kicker}</p>
              <h1 id="inst-title" className="display mt-3 max-w-[24ch]">
                {inst.title}
              </h1>
              <span className="mt-5 block h-[2px] w-16 bg-gold" aria-hidden="true" />
            </BlurFade>

            <div className="mt-7 grid gap-10 md:grid-cols-12 md:gap-12">
              <BlurFade delay={0.05} className="md:col-span-7">
                <p className="lead max-w-[46ch]">{inst.lead}</p>
                <p className="mt-4 text-[0.8rem] text-muted">{inst.meta.join('  ·  ')}</p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Button asChild variant="solid">
                    <a href={wa(inst.opener)} target="_blank" rel="noopener noreferrer">
                      <MessageCircle size={17} strokeWidth={1.7} />
                      {inst.cta.button}
                    </a>
                  </Button>
                  <Button asChild variant="line">
                    <a href="/jobs/">الطلبات المفتوحة</a>
                  </Button>
                </div>
              </BlurFade>

              <BlurFade delay={0.1} className="md:col-span-5">
                <div className="border border-line bg-paper-2 p-5 md:p-6">
                  <p className="font-display text-[0.98rem] font-semibold text-emerald">
                    {inst.briefTitle}
                  </p>
                  <ul className="bullets mt-3">
                    {inst.brief.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[0.76rem] text-muted">{inst.briefNote}</p>
                </div>
              </BlurFade>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="inst-coverage">
          <div className="wrap">
            <BlurFade>
              <SecHead
                id="inst-coverage"
                no={inst.coverage.no}
                kicker={inst.coverage.kicker}
                title={inst.coverage.title}
                sub={inst.coverage.sub}
              />
            </BlurFade>
            <BlurFade delay={0.05}>
              <dl className="fields mt-8">
                {inst.coverage.rows.map((row) => (
                  <div key={row.k} className="field-row">
                    <dt>{row.k}</dt>
                    <dd>{row.v}</dd>
                  </div>
                ))}
              </dl>
            </BlurFade>
          </div>
        </section>

        <RosterSection block={inst.talent} id="inst-talent" />

        <RosterSection block={inst.cadres} id="inst-cadres" />

        <section className="section" aria-labelledby="inst-steps">
          <div className="wrap">
            <BlurFade>
              <SecHead
                id="inst-steps"
                no={inst.steps.no}
                kicker={inst.steps.kicker}
                title={inst.steps.title}
                sub={inst.steps.sub(arWord(inst.steps.items.length))}
              />
            </BlurFade>
            <BlurFade delay={0.05}>
              <ol className="ledger mt-8">
                {inst.steps.items.map((step, i) => (
                  <li key={step.title}>
                    <div className="ledger-row">
                      <span className="ledger-num">{ar2(i + 1)}</span>
                      <span className="ledger-title">{step.title}</span>
                      <span className="ledger-body">{step.body}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </BlurFade>
          </div>
        </section>

        <section className="section" aria-labelledby="inst-value">
          <div className="wrap">
            <BlurFade>
              <SecHead
                id="inst-value"
                no={inst.value.no}
                kicker={inst.value.kicker}
                title={inst.value.title(arWord(inst.value.rows.length))}
              />
            </BlurFade>
            <BlurFade delay={0.05}>
              <dl className="fields mt-8">
                {inst.value.rows.map((row) => (
                  <div key={row.k} className="field-row">
                    <dt>{row.k}</dt>
                    <dd>{row.v}</dd>
                  </div>
                ))}
              </dl>
            </BlurFade>

            <BlurFade delay={0.1}>
              <div className="mt-10 border-t border-line pt-6">
                <p className="kicker">احتياجات نعمل عليها الآن</p>
                <ul className="inst-chips mt-4">
                  {openJobs.map((job) => (
                    <li key={job.id}>
                      <a
                        className="inst-chip"
                        href={job.slug ? `/jobs/${job.slug}/` : wa(job.wa)}
                        {...(job.slug ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                      >
                        <span className="inst-chip__title">{job.title}</span>
                        <span className="inst-chip__meta">
                          {(() => {
                            const place = job.city || job.country
                            return place && !job.title.includes(place) ? <span>{place}</span> : null
                          })()}
                          <ArrowUpLeft size={13} strokeWidth={1.6} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </BlurFade>
          </div>
        </section>

        <section className="section" aria-labelledby="inst-terms">
          <div className="wrap">
            <BlurFade>
              <SecHead
                id="inst-terms"
                no={inst.terms.no}
                kicker={inst.terms.kicker}
                title={inst.terms.title}
              />
            </BlurFade>
            <BlurFade delay={0.05}>
              <ul className="bullets mt-6 max-w-[62ch]">
                {inst.terms.items.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </BlurFade>
          </div>
        </section>

        <section className="band-dark section" aria-labelledby="inst-cta">
          <div className="wrap grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <h2 id="inst-cta" className="display-sm max-w-[24ch] text-[#f4eddc]">
                {inst.cta.title}
              </h2>
              <p className="lead mt-3 max-w-[46ch]">{inst.cta.body}</p>
            </div>
            <div className="md:col-span-5">
              <Button asChild variant="gold" size="block">
                <a href={wa(inst.opener)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={17} strokeWidth={1.7} />
                  {inst.cta.button}
                </a>
              </Button>
              <p className="mt-3 text-[0.76rem] text-[rgba(239,231,213,0.6)]">{inst.cta.note}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
