import { brand, contacts, links, nav, wa } from '../../data/content'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="band-dark mt-0 site-foot">
      <div className="wrap py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="white" size={42} className="footer-logo" />
            <p className="mt-4 max-w-[34ch] text-[0.86rem] leading-[1.9] text-[rgba(239,231,213,0.66)]">
              {brand.tagline}. نربط الأطباء والكوادر الطبية بالفرص المناسبة، ونرشدهم في الترخيص
              والتصنيف حتى مباشرة العمل.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-3 font-display text-[0.82rem] font-semibold text-[#f0dca8]">الموقع</h3>
            <ul className="grid gap-1.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[0.86rem] text-[rgba(239,231,213,0.72)] transition-colors hover:text-[#f0dca8]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="mb-3 font-display text-[0.82rem] font-semibold text-[#f0dca8]">
              القنوات
            </h3>
            <ul className="grid gap-1.5">
              <li>
                <a
                  href={links.channel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.86rem] text-[rgba(239,231,213,0.72)] transition-colors hover:text-[#f0dca8]"
                >
                  قناة واتساب Doctor Hiring
                </a>
              </li>
              <li>
                <a
                  href={links.classificationGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.86rem] text-[rgba(239,231,213,0.72)] transition-colors hover:text-[#f0dca8]"
                >
                  جروب إرشاد التصنيف والتسجيل
                </a>
              </li>
              <li>
                <a
                  href={wa()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.86rem] text-[rgba(239,231,213,0.72)] transition-colors hover:text-[#f0dca8]"
                  dir="ltr"
                >
                  {contacts.items[1].phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="mt-10 border-0 border-t border-[rgba(217,185,120,0.22)]" />
        <div className="mt-5 flex flex-col gap-2 text-[0.76rem] text-[rgba(239,231,213,0.55)] md:flex-row md:items-center md:justify-between">
          <p>{contacts.note}</p>
          <p className="latin shrink-0" dir="ltr">© Doctor Hiring</p>
        </div>
      </div>
    </footer>
  )
}
