import * as React from 'react'
import { Button } from '../ui/button'
import { Logo } from './Logo'
import { nav, wa } from '../../data/content'

export function Header() {
  const [progress, setProgress] = React.useState(0)

  React.useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header className="site-head">
      <span className="progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      <a className="skip-link" href="#content">
        تخطَّ إلى المحتوى الرئيسي
      </a>
      <div className="wrap">
        <div className="head-row">
          <a href="/" className="brand-mark" aria-label="Doctor Hiring — الصفحة الرئيسية">
            <Logo size={30} />
          </a>

          <nav aria-label="أقسام الموقع" className="head-nav">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="head-cta">
            <Button asChild variant="line" size="sm">
              <a href={wa()} target="_blank" rel="noopener noreferrer">
                واتساب
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
