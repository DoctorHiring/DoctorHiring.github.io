import { ArrowLeft, ArrowUpLeft } from 'lucide-react'
import { ar2 } from '../lib/num'
import { brand, jobs, wa } from '../data/content'

const paletteA = ['#0F3A2E', '#A97C33', '#F5F0E4', '#14231D']
const paletteB = ['#07120F', '#D8B26A', '#F6F0E2', '#123C30']
const paletteC = ['#0B4A42', '#A75F38', '#E9E1CF', '#08302C']

function Swatches({ colors }: { colors: string[] }) {
  return (
    <div className="cp-swatches" aria-hidden="true">
      {colors.map((c) => (
        <span key={c} className="cp-swatch" style={{ background: c }} />
      ))}
    </div>
  )
}

function Meta({
  letter,
  name,
  desc,
  type,
  colors,
  id,
}: {
  letter: string
  name: string
  desc: string
  type: string
  colors: string[]
  id: string
}) {
  return (
    <div className="cp-meta" id={id}>
      <div className="cp-id">
        <span className="cp-letter">{letter}</span>
        <div>
          <p className="cp-name">{name}</p>
          <p className="cp-desc">{desc}</p>
        </div>
      </div>
      <div className="cp-specs">
        <span>
          <b>الطباعة:</b> {type}
        </span>
        <Swatches colors={colors} />
      </div>
    </div>
  )
}

function Register() {
  const list = jobs.slice(0, 5)
  return (
    <div className="cA">
      <div className="cA-top">
        <span className="brand">DOCTOR HIRING</span>
        <span>توظيف طبي · السعودية وقطر</span>
        <span>٢٠٢٦</span>
      </div>
      <div className="cA-hero">
        <div className="cA-rail" aria-hidden="true">
          <span>٠١</span>
          <span>٠٢</span>
          <span>٠٣</span>
        </div>
        <div>
          <div className="cA-meta-row">
            <span>آخر تحديث {brand.updated}</span>
            <span>·</span>
            <span>{ar2(jobs.length)} طلبات معلنة</span>
            <span>·</span>
            <span>السعودية وقطر</span>
          </div>
          <h1>توظيف طبي للمملكة العربية السعودية ودول الخليج</h1>
          <span className="rule" />
          <p className="lead">
            نربط الأطباء والتمريض بالفرص المناسبة، ونساعد المنشآت الطبية في الوصول إلى مرشحين
            مناسبين لاحتياجها، مع إرشاد ومتابعة لإجراءات الترخيص والتصنيف والسفر.
          </p>
          <div className="cA-actions">
            <a className="cA-btn" href="#jobs">
              شاهد الطلبات الحالية
            </a>
            <a className="cA-btn ghost" href={wa()} target="_blank" rel="noopener noreferrer">
              تواصل واتساب
            </a>
          </div>
        </div>
        <div className="cA-plate">
          <img src={brand.emblem} alt="" />
          <div>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, direction: 'ltr' }}>
              Doctor Hiring
            </p>
            <p style={{ fontSize: '0.7rem', color: 'rgba(240,220,168,0.65)' }}>{brand.tagline}</p>
          </div>
        </div>
      </div>
      <div className="cA-register">
        <div className="cA-sec">
          <span>الطلبات الحالية</span>
          <span>٠١</span>
        </div>
        {list.map((job, i) => (
          <a
            key={job.id}
            className="cA-row"
            href={job.slug ? `/jobs/${job.slug}/` : wa(job.wa)}
            target={job.slug ? undefined : '_blank'}
            rel={job.slug ? undefined : 'noopener noreferrer'}
          >
            <i>{ar2(i + 1)}</i>
            <span>
              <b>{job.title}</b>
              <small>{job.summary}</small>
            </span>
            <em>{job.city ?? job.country}</em>
          </a>
        ))}
      </div>
    </div>
  )
}

function Night() {
  const list = jobs.slice(0, 4)
  return (
    <div className="cB">
      <div className="cB-top">
        <span style={{ direction: 'ltr' }}>DOCTOR HIRING</span>
        <span>الطلبات · التصنيف · الخدمات</span>
      </div>
      <div className="cB-hero">
        <p className="cB-kicker">توظيف طبي · السعودية وقطر</p>
        <h1>
          توظيف طبي للمملكة العربية السعودية <span>ودول الخليج</span>
        </h1>
        <p className="lead">
          نربط الأطباء والتمريض بالفرص المناسبة، ونرشدهم في الترخيص والتصنيف حتى مباشرة العمل.
        </p>
        <div className="cB-actions">
          <a className="cB-btn" href="#jobs">
            شاهد الطلبات
          </a>
          <a className="cB-btn ghost" href={wa()} target="_blank" rel="noopener noreferrer">
            واتساب مباشر
          </a>
        </div>
      </div>
      <div className="cB-rail-head">
        <span>الطلبات الحالية</span>
        <span>{ar2(jobs.filter((job) => (job.status ?? 'open') === 'open').length)} طلبات · آخر تحديث {brand.updated}</span>
      </div>
      <div className="cB-rail">
        {list.map((job, i) => (
          <a
            key={job.id}
            className="cB-card"
            href={job.slug ? `/jobs/${job.slug}/` : wa(job.wa)}
            target={job.slug ? undefined : '_blank'}
            rel={job.slug ? undefined : 'noopener noreferrer'}
          >
            <span className="idx">{ar2(i + 1)}</span>
            <span className="tag">{job.badge}</span>
            <b>{job.title}</b>
            <small>{job.summary}</small>
          </a>
        ))}
      </div>
      <div className="cB-statement">
        <p>مقابلتك عبر زووم، من مكانك</p>
        <span>مقابلات أونلاين مع إدارة الجهة، بعد مراجعة الملف وموافقتها</span>
      </div>
    </div>
  )
}

function Atlas() {
  const list = jobs.slice(0, 5)
  const cells = [
    { code: 'KSA 24.7N 46.7E', name: 'السعودية', note: '٧ طلبات معلنة' },
    { code: 'QAT 25.3N 51.5E', name: 'قطر', note: 'بحث مفتوح' },
    { code: 'ARE 24.4N 54.4E', name: 'الإمارات', note: 'استقبال ملفات' },
    { code: 'KWT 29.3N 47.9E', name: 'الكويت', note: 'استقبال ملفات' },
  ]
  return (
    <div className="cC">
      <div className="cC-top">
        <span className="mono">DOCTOR HIRING / GULF</span>
        <span>الطلبات · التصنيف · القنوات</span>
      </div>
      <div className="cC-hero">
        <div>
          <span className="cC-label">SA · QA · AE · BH · KW</span>
          <h1>توظيف طبي للمملكة العربية السعودية ودول الخليج</h1>
          <p className="lead">
            نربط الأطباء والتمريض بالفرص المناسبة، مع إرشاد ومتابعة لإجراءات الترخيص والتصنيف
            والسفر.
          </p>
          <div className="cC-actions">
            <a className="cC-btn" href="#jobs">
              استعرض الطلبات
            </a>
            <a className="cC-btn ghost" href={wa()} target="_blank" rel="noopener noreferrer">
              واتساب
            </a>
          </div>
        </div>
        <div className="cC-cells">
          {cells.map((cell) => (
            <div key={cell.name} className="cC-cell">
              <span>{cell.code}</span>
              <b>{cell.name}</b>
              <small>{cell.note}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="cC-ledger">
        <div className="cC-ledger-head">
          <span>سجل الطلبات</span>
          <span>{ar2(jobs.length)} سجلات</span>
        </div>
        {list.map((job, i) => (
          <a
            key={job.id}
            className="cC-row"
            href={job.slug ? `/jobs/${job.slug}/` : wa(job.wa)}
            target={job.slug ? undefined : '_blank'}
            rel={job.slug ? undefined : 'noopener noreferrer'}
          >
            <i>{ar2(i + 1)}</i>
            <span>
              <b>{job.title}</b>
              <small>{job.summary}</small>
            </span>
            <em>{job.country === 'قطر' ? 'QAT' : 'KSA'}</em>
          </a>
        ))}
      </div>
    </div>
  )
}

export function Concepts() {
  return (
    <>
      <header className="site-head">
        <div className="wrap flex h-[62px] items-center justify-between">
          <a href="/" className="brand-mark">
            <img src={brand.emblem} alt="" width={30} height={30} />
            <span className="brand-word">Doctor Hiring</span>
          </a>
          <a href="/" className="link-arrow text-[0.82rem]">
            العودة إلى الموقع
            <ArrowUpLeft size={14} strokeWidth={1.6} />
          </a>
        </div>
      </header>

      <main id="content" className="cp-wrap">
        <div className="cp-head">
          <p className="kicker">مراجعة تصميم · صفحة داخلية</p>
          <h1 className="cp-title mt-2">
            ثلاثة تصورات للواجهة نفسها، بثلاث لغات بصرية مختلفة تمامًا
          </h1>
          <p className="lead mt-3 max-w-[70ch]">
            كل تصور يعرض نفس المحتوى: العنوان الرئيسي، الطلبات الحالية، وإيقاع الأقسام. الفرق في
            التخطيط والطباعة واللون والعناصر البصرية. الاتجاه الأول هو ما اعتمدناه للموقع النهائي.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2 text-[0.78rem]">
            {[
              { id: 'concept-a', label: 'أ · السجل' },
              { id: 'concept-b', label: 'ب · الليل' },
              { id: 'concept-c', label: 'ج · الأطلس' },
            ].map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-flex min-h-[40px] items-center border border-line px-3 font-display text-[0.78rem] font-semibold text-emerald transition-colors hover:border-gold hover:text-gold"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <section className="cp-block">
          <Meta
            id="concept-a"
            letter="أ"
            name="السجل — اتجاه مقترح للموقع النهائي"
            desc="صفحة تُقرأ كسجل مطبوع فاخر: ورق عاجي، خطوط شعرية رفيعة، أرقام أقسام، ولا بطاقات ولا ظلال. الطلبات صفوف في جدول تحريري، والذهبي يظهر في القواعد والأرقام فقط. هادئ، موثوق، ويحتمل نصوصًا طويلة دون ازدحام."
            type="Kufam للعناوين · IBM Plex Sans Arabic للنصوص · بلا زوايا دائرية"
            colors={paletteA}
          />
          <div className="cp-canvas">
            <Register />
          </div>
        </section>

        <section className="cp-block">
          <Meta
            id="concept-b"
            letter="ب"
            name="الليل — سينمائي غامق"
            desc="زمردي شبه أسود، عنوان ضخم يتصدر الشاشة، وأرقام مفرّغة. الطلبات شريط أفقي يُسحب بدل قائمة طويلة. إحساس بهو عيادة فاخر ليلًا: مسرحي وجذاب، لكنه يستهلك مساحة أكبر لكل طلب."
            type="Kufam بأحجام ضخمة · تباين عالٍ · قواعد ذهبية رفيعة"
            colors={paletteB}
          />
          <div className="cp-canvas">
            <Night />
          </div>
        </section>

        <section className="cp-block">
          <Meta
            id="concept-c"
            letter="ج"
            name="الأطلس — مكاني وإحداثيات"
            desc="رملي مع أخضر مزرق ونحاسي، وشبكة هندسية خفيفة. البلدان خلايا بإحداثياتها، والطلبات سجل بخطوط منقّطة. يبدو كأداة تخطيط طبي حديثة؛ يبرز الجغرافيا لكنه يهتم بالموقع أكثر من الشخص."
            type="Kufam للعناوين · لاتيني أحادي للأكواد · خطوط منقّطة"
            colors={paletteC}
          />
          <div className="cp-canvas">
            <Atlas />
          </div>
        </section>

        <div className="cp-block pb-16">
          <a href="/" className="link-arrow">
            العودة إلى الموقع النهائي
            <ArrowLeft size={15} strokeWidth={1.6} />
          </a>
        </div>
      </main>
    </>
  )
}
