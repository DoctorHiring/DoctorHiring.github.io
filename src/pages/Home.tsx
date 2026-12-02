import * as React from 'react'
import { ArrowLeft, ArrowUpLeft, Check, MessageCircle, Phone, Radio, Video } from 'lucide-react'
import { Logo } from '../components/site/Logo'
import { Button } from '../components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion'
import { BlurFade } from '../components/magic/blur-fade'
import { Marquee } from '../components/magic/marquee'
import { Header } from '../components/site/Header'
import { SectionHead } from '../components/site/SectionHead'
import { JobRow } from '../components/site/JobRow'
import { Footer } from '../components/site/Footer'
import { ar, ar2 } from '../lib/num'
import { cn } from '../lib/utils'
import {
  apply,
  arWord,
  brand,
  classification,
  communities,
  contacts,
  faq,
  heroSpecialtyTiles,
  institutions,
  jobs,
  links,
  openers,
  pausedNote,
  process,
  qatarNote,
  services,
  specialtyIndex,
  wa,
  why,
  zoom,
  type Job,
  type SpecialtyKey,
} from '../data/content'

type Spec = SpecialtyKey | 'الكل'

function JobsTeaser() {
  const open = jobs.filter((job) => (job.status ?? 'open') === 'open')
  const picks: Job[] = []
  const featured = open.find((job) => job.featured)
  if (featured) picks.push(featured)
  for (const job of open) {
    if (picks.length >= 3) break
    if (picks.includes(job)) continue
    if (picks.some((picked) => picked.specialties[0] === job.specialties[0])) continue
    picks.push(job)
  }
  for (const job of open) {
    if (picks.length >= 3) break
    if (!picks.includes(job)) picks.push(job)
  }
  const rest = open.length - picks.length

  return (
    <section className="section" id="jobs" aria-labelledby="jobs-title">
      <div className="wrap">
        <BlurFade>
          <SectionHead
            id="jobs-title"
            no="٠١"
            kicker={`آخر تحديث ${brand.updated} · ${ar(open.length)} طلبات معلنة`}
            title="أبرز الطلبات الحالية"
            sub={`${arWord(picks.length)} طلبات من القائمة. القائمة الكاملة بحالة كل طلب وتفاصيله في صفحة الطلبات.`}
          />
        </BlurFade>

        <ul className="register">
          {picks.map((job, i) => (
            <JobRow key={job.id} job={job} index={i} />
          ))}
        </ul>

        <BlurFade delay={0.05}>
          <div className="mt-9 border border-line bg-[color-mix(in_srgb,var(--color-emerald)_4%,transparent)] p-5 md:p-7">
            <p className="kicker">القائمة الكاملة</p>
            <p className="mt-2 max-w-[52ch] text-[0.92rem] leading-[1.9] text-ink-soft">
              {rest > 0
                ? `بقية الطلبات (${ar(rest)}) في صفحة الطلبات، مع الفلاتر حسب التخصص والمكان والتصنيف.`
                : 'كل الطلبات في صفحة واحدة، مع الفلاتر حسب التخصص والمكان والتصنيف.'}
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Button asChild variant="solid" className="btn-xl">
                <a href="/jobs/">
                  <span>صفحة الطلبات الكاملة</span>
                  <ArrowLeft size={18} strokeWidth={1.7} />
                </a>
              </Button>
              <Button asChild variant="line" className="btn-xl">
                <a href={wa(openers.inquiry)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={18} strokeWidth={1.7} />
                  <span>أرسل تخصصك على واتساب</span>
                </a>
              </Button>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}

function InstitutionsBand() {
  return (
    <section id="institutions" className="section" aria-labelledby="institutions-title">
      <div className="wrap">
        <BlurFade>
          <div className="grid gap-8 border border-line bg-[color-mix(in_srgb,var(--color-emerald)_5%,transparent)] p-6 md:grid-cols-12 md:items-center md:gap-10 md:p-9">
            <div className="md:col-span-7">
              <p className="kicker">{institutions.kicker}</p>
              <h2 id="institutions-title" className="display-sm mt-3 max-w-[24ch]">
                قسم خاص بالمؤسسات الطبية
              </h2>
              <p className="mt-4 max-w-[54ch] text-[0.9rem] leading-[1.95] text-ink-soft">
                للمجمعات والمستشفيات مسار مختلف: تكتب احتياجك مرة واحدة، ونتولى البحث والفرز
                والتحقق، ونرسل قائمة قصيرة بحالة الترخيص لكل مرشح.
              </p>
              <ul className="inst-mini mt-5">
                {institutions.meta.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 md:col-span-5 md:items-stretch">
              <Button asChild variant="solid" className="btn-xl">
                <a href="/institutions/">
                  <span>ادخل قسم المؤسسات</span>
                  <ArrowLeft size={18} strokeWidth={1.7} />
                </a>
              </Button>
              <Button asChild variant="line" className="btn-xl">
                <a href={wa(institutions.opener)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={18} strokeWidth={1.7} />
                  <span>أرسل احتياجك على واتساب</span>
                </a>
              </Button>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}

function ZoomBand() {
  return (
    <section id="zoom" className="band-dark" aria-labelledby="zoom-title">
      <div className="wrap section grid items-center gap-10 md:grid-cols-12 md:gap-12">
        <BlurFade className="md:col-span-7">
          <p className="kicker text-[#d9b978]">{zoom.kicker}</p>
          <h2 id="zoom-title" className="display mt-3 max-w-[16ch] text-[#f4eddc]">
            {zoom.title}
          </h2>
          <p className="lead mt-4 max-w-[46ch]">{zoom.lead}</p>

          <ol className="mt-7 grid gap-3">
            {zoom.notes.map((note, i) => (
              <li key={note} className="flex items-start gap-3">
                <span className="num mt-[0.15rem] text-[0.78rem] text-[#d9b978]">{ar2(i + 1)}</span>
                <span className="text-[0.9rem] leading-[1.8] text-[rgba(239,231,213,0.82)]">
                  {note}
                </span>
              </li>
            ))}
          </ol>

          <p className="mt-5 max-w-[52ch] text-[0.8rem] text-[rgba(239,231,213,0.58)]">
            {zoom.footnote}
          </p>

          <Button asChild variant="gold" className="mt-7">
            <a href={wa(openers.zoom)} target="_blank" rel="noopener noreferrer">
              {zoom.cta}
            </a>
          </Button>
        </BlurFade>

        <BlurFade delay={0.1} className="md:col-span-5">
          <div className="screen-frame">
            <div className="screen-inner">
              <div className="flex flex-col items-center gap-3">
                <Video size={34} strokeWidth={1.2} />
                <span className="latin text-[0.72rem] tracking-[0.16em] text-[rgba(240,220,168,0.65)]">
                  ZOOM
                </span>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-[0.76rem] text-[rgba(239,231,213,0.55)]">
            مقابلة أونلاين مع إدارة الجهة، بعد مراجعة الملف وموافقتها
          </p>
        </BlurFade>
      </div>
    </section>
  )
}

function Classification() {
  return (
    <section className="section" id="classification" aria-labelledby="classification-title">
      <div className="wrap">
        <BlurFade>
          <SectionHead
            id="classification-title"
            no="٠٢"
            kicker="إرشاد قبل الترشيح"
            title={classification.title}
            sub={classification.lead}
          />
        </BlurFade>

        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <BlurFade className="md:col-span-7">
            <ol className="ledger">
              {classification.steps.map((step, i) => (
                <li key={step}>
                  <div className="ledger-row ledger-row--wide">
                    <span className="ledger-num">{ar2(i + 1)}</span>
                    <span className="ledger-body">{step}</span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-7">
              <Button asChild variant="solid">
                <a href={wa(openers.classification)} target="_blank" rel="noopener noreferrer">
                  {classification.cta}
                </a>
              </Button>
            </div>
            <a
              href={links.classificationGroup}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow mt-4 inline-flex"
            >
              {classification.groupCta}
              <ArrowUpLeft size={15} strokeWidth={1.6} />
            </a>
          </BlurFade>

          <BlurFade delay={0.08} className="md:col-span-5">
            <div className="border border-line bg-paper-2 p-5 md:p-6">
              <h3 className="font-display text-[0.98rem] font-semibold text-emerald">
                {classification.docsTitle}
              </h3>
              <ul className="bullets mt-3">
                {classification.docs.map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>
              <p className="mt-3 text-[0.76rem] leading-[1.8] text-muted">
                {classification.docsNote}
              </p>
            </div>

            <div className="mt-6">
              <h3 className="font-display text-[0.92rem] font-semibold text-emerald">
                {classification.sourcesTitle}
              </h3>
              <ul className="src-list mt-2">
                {classification.sources.map((src) => (
                  <li key={src.href}>
                    <a href={src.href} target="_blank" rel="noopener noreferrer" className="src-link">
                      {src.label}
                      <ArrowUpLeft size={14} strokeWidth={1.6} className="shrink-0 text-gold" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[0.76rem] leading-[1.8] text-muted">
                {classification.sourcesNote}
              </p>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <BlurFade>
          <SectionHead
            id="services-title"
            no="٠٣"
            kicker="ما نقدمه"
            title={services.title}
            sub={services.lead}
          />
        </BlurFade>

        <BlurFade delay={0.05}>
          <ol className="ledger">
            {services.items.map((item, i) => (
              <li key={item.title}>
                <div className="ledger-row">
                  <span className="ledger-num">{ar2(i + 1)}</span>
                  <span className="ledger-title">{item.title}</span>
                  <span className="ledger-body">{item.body}</span>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 max-w-[70ch] text-[0.78rem] leading-[1.85] text-muted">
            {services.footnote}
          </p>
        </BlurFade>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="section" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <BlurFade>
          <SectionHead
            id="process-title"
            no="٠٤"
            kicker="خطوات واضحة"
            title={process.title}
            sub="أربع خطوات من أول رسالة وحتى مباشرة العمل، دون أن ترسل مستندات قبل أن تعرف الطلب."
          />
        </BlurFade>

        <BlurFade delay={0.05}>
          <ol className="grid gap-6 border-t border-line pt-6 md:grid-cols-4 md:gap-8">
            {process.steps.map((step, i) => (
              <li key={step}>
                <span className="num block text-[0.8rem] text-gold">{ar2(i + 1)}</span>
                <span className="mt-2 block h-px w-8 bg-gold-soft" aria-hidden="true" />
                <p className="mt-3 text-[0.88rem] leading-[1.85] text-ink-soft">{step}</p>
              </li>
            ))}
          </ol>
        </BlurFade>

        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <BlurFade delay={0.1} className="md:col-span-5">
            <div className="border border-line p-5 md:p-6">
              <h3 className="font-display text-[0.98rem] font-semibold text-emerald">
                {process.docsTitle}
              </h3>
              <ul className="bullets mt-3">
                {process.docs.map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>
              <p className="mt-3 text-[0.76rem] text-muted">{process.docsNote}</p>
            </div>
          </BlurFade>

          <BlurFade delay={0.14} className="md:col-span-7">
            <h3 className="font-display text-[1.05rem] font-semibold text-emerald">{why.title}</h3>
            <div className="why-grid mt-3">
              {why.items.map((item) => (
                <div key={item.title} className="why-cell">
                  <h4>{item.title}</h4>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="wrap grid gap-8 md:grid-cols-12 md:gap-12">
        <BlurFade className="md:col-span-4">
          <SectionHead id="faq-title" no="٠٥" kicker="قبل أن تراسلنا" title={faq.title} />
        </BlurFade>
        <BlurFade delay={0.06} className="md:col-span-8">
          <Accordion type="single" collapsible className="border-t border-line">
            {faq.items.map((item, i) => (
              <AccordionItem key={item.q} value={`faq-${i}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </BlurFade>
      </div>
    </section>
  )
}

function ApplyBand() {
  const [copied, setCopied] = React.useState(false)
  const share = async () => {
    const url = 'https://doctorhiring.github.io/'
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Doctor Hiring', url })
        return
      } catch {
        /* user cancelled — fall back to copy */
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <section className="band-dark" id="apply" aria-labelledby="apply-title">
      <div className="wrap section">
        <BlurFade>
          <div className="grid gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-7">
              <p className="kicker text-[#d9b978]">خطوة واحدة</p>
              <h2 id="apply-title" className="display mt-3 max-w-[14ch] text-[#f4eddc]">
                {apply.title}
              </h2>
              <p className="lead mt-4">{apply.lead}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {apply.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[0.88rem] text-[rgba(239,231,213,0.82)]"
                  >
                    <Check size={15} strokeWidth={1.8} className="text-[#d9b978]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5 md:pt-10">
              <div className="grid gap-2">
                <Button asChild variant="gold" size="block">
                  <a href={wa(openers.inquiry)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={17} strokeWidth={1.7} />
                    {apply.primary}
                  </a>
                </Button>
                <Button
                  asChild
                  variant="line"
                  size="block"
                  className="border-[rgba(217,185,120,0.42)] text-[#f0dca8] hover:text-[#f4eddc]"
                >
                  <a href={links.channel} target="_blank" rel="noopener noreferrer">
                    {apply.channel}
                  </a>
                </Button>
                <button
                  type="button"
                  onClick={share}
                  className="btn btn-quiet text-[rgba(239,231,213,0.7)] hover:text-[#f0dca8]"
                >
                  {copied ? 'تم نسخ رابط الصفحة' : apply.share}
                </button>
              </div>
              <p className="mt-4 text-[0.74rem] leading-[1.8] text-[rgba(239,231,213,0.5)]">
                لا ترسل مستندات حساسة في أول رسالة. نطلبها منك عند الحاجة فقط.
              </p>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}

function Communities() {
  return (
    <section className="section" id="community" aria-labelledby="community-title">
      <div className="wrap">
        <BlurFade>
          <SectionHead
            id="community-title"
            no="٠٦"
            kicker="ابقَ قريبًا"
            title={communities.title}
            sub={communities.lead}
          />
        </BlurFade>
        <BlurFade delay={0.05}>
          <ul className="ledger">
            {communities.items.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comm-row group"
                >
                  <span className="ledger-num">{ar2(i + 1)}</span>
                  <span className="comm-main">
                    <span className="ledger-title block">{item.title}</span>
                    <span className="mt-1 block text-[0.72rem] text-gold">{item.label}</span>
                  </span>
                  <span className="ledger-body comm-body">{item.body}</span>
                  <ArrowUpLeft
                    size={16}
                    strokeWidth={1.6}
                    className="comm-arrow mt-1 shrink-0 text-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </BlurFade>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="wrap grid gap-8 md:grid-cols-12 md:gap-12">
        <BlurFade className="md:col-span-4">
          <SectionHead
            id="contact-title"
            no="٠٧"
            kicker="أرقام مباشرة"
            title={contacts.title}
            sub={contacts.lead}
          />
        </BlurFade>
        <BlurFade delay={0.06} className="md:col-span-8">
          <ul className="border-t border-line">
            {contacts.items.map((person) => (
              <li key={person.wa} className="contact-row">
                <div>
                  <p className="font-display text-[1rem] font-semibold text-emerald">
                    {person.name}
                  </p>
                  <a className="tel-link mt-1" href={`tel:${person.tel}`}>
                    {person.phone}
                  </a>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button asChild variant="line" size="sm">
                    <a href={`https://wa.me/${person.wa}`} target="_blank" rel="noopener noreferrer">
                      <MessageCircle size={15} strokeWidth={1.7} />
                      واتساب
                    </a>
                  </Button>
                  <Button asChild variant="quiet" size="sm">
                    <a href={`tel:${person.tel}`}>
                      <Phone size={15} strokeWidth={1.7} />
                      اتصال
                    </a>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[0.76rem] leading-[1.85] text-muted">{contacts.note}</p>
        </BlurFade>
      </div>
    </section>
  )
}

function Masthead({ onPick }: { onPick: (key: Spec) => void }) {
  return (
    <section className="masthead" aria-labelledby="hero-title">
      <div className="wrap grid gap-9 md:grid-cols-12 md:items-stretch md:gap-10">
        <div className="md:col-span-7 md:flex md:flex-col md:justify-center">
          <ul className="meta-row">
            <li>آخر تحديث {brand.updated}</li>
            <li>{ar(jobs.length)} طلبات معلنة</li>
            <li>السعودية وقطر</li>
          </ul>

          <h1 id="hero-title" className="display mt-5 max-w-[20ch]">
            توظيف طبي للمملكة العربية السعودية ودول الخليج
          </h1>
          <span className="mt-5 block h-[2px] w-16 bg-gold" aria-hidden="true" />

          <p className="lead mt-5 max-w-[46ch]">
            نربط الأطباء والتمريض بالفرص المناسبة، ونساعد المنشآت الطبية في الوصول إلى مرشحين
            مناسبين لاحتياجها، مع إرشاد ومتابعة لإجراءات الترخيص والتصنيف والسفر.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button asChild variant="solid">
              <a href="/jobs/">
                شاهد الطلبات الحالية
                <ArrowLeft size={17} strokeWidth={1.7} />
              </a>
            </Button>
            <Button asChild variant="line">
              <a href={wa(openers.inquiry)} target="_blank" rel="noopener noreferrer">
                تواصل واتساب مباشر
              </a>
            </Button>
            <Button asChild variant="quiet">
              <a href={links.channel} target="_blank" rel="noopener noreferrer">
                تابع القناة
                <Radio size={16} strokeWidth={1.7} />
              </a>
            </Button>
          </div>
        </div>

        <aside className="md:col-span-5" aria-label="هوية Doctor Hiring">
          <div className="plate">
            <Logo tone="white" size={86} />
            <div className="text-center">
              <span
                className="mx-auto mt-3 block h-px w-12 bg-[rgba(217,185,120,0.5)]"
                aria-hidden="true"
              />
              <p className="mt-3 font-display text-[0.82rem] font-semibold text-[#e9dcb8]">
                {brand.tagline}
              </p>
            </div>
            <p className="latin text-center text-[0.68rem] tracking-[0.14em] text-[rgba(240,220,168,0.6)]">
              SA · QA · AE · BH · KW
            </p>
          </div>
        </aside>
      </div>

      <div className="wrap mt-8">
        <div className="border-y border-line py-2.5">
          <Marquee
            items={[
              'أطباء',
              'أطباء الأسنان',
              'الجلدية',
              'جراحة التجميل',
              'الباطنة',
              'الأشعة والعلاج الطبيعي',
              'التمريض',
              'التخصصات الأخرى',
            ]}
          />
        </div>
      </div>

      <div className="wrap mt-10">
        <p className="kicker">ابدأ بمهنتك أو تخصصك</p>
        <p className="mt-1 text-[0.82rem] text-muted">
          اختر تخصصك لتضييق الطلبات، أو راسلنا على واتساب برسالة جاهزة.
        </p>
        <div className="spec-grid mt-4">
          {heroSpecialtyTiles.map((tile) =>
            tile.filter ? (
              <button
                key={tile.label}
                type="button"
                className="spec-cell text-start"
                onClick={() => onPick(tile.filter as Spec)}
              >
                <strong>{tile.label}</strong>
                <span>{tile.note}</span>
              </button>
            ) : (
              <a
                key={tile.label}
                href={wa(openers.general(tile.wa))}
                target="_blank"
                rel="noopener noreferrer"
                className="spec-cell"
              >
                <strong>{tile.label}</strong>
                <span>{tile.note}</span>
              </a>
            ),
          )}
        </div>
      </div>
    </section>
  )
}

export function Home() {
  // A specialty picked from the hero tiles opens the full register on the jobs page.
  const pick = (key: Spec) => {
    window.location.href = key === 'الكل' ? '/jobs/' : `/jobs/?spec=${encodeURIComponent(key)}`
  }

  return (
    <>
      <Header />
      <main id="content">
        <Masthead onPick={pick} />
        <JobsTeaser />
        <InstitutionsBand />
        <ZoomBand />
        <Classification />
        <Services />
        <Process />
        <Faq />
        <ApplyBand />
        <Communities />
        <Contact />
      </main>
      <Footer />
      <a className="fab" href={wa()} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={18} strokeWidth={1.8} />
        واتساب
      </a>
      <a className="to-top" href="#content" aria-label="العودة إلى أعلى الصفحة">
        <span aria-hidden="true">↑</span>
      </a>
    </>
  )
}
