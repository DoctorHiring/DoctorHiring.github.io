import { hydrateRoot, createRoot } from 'react-dom/client'
import './styles.css'
import { App } from './App'

const rootEl = document.getElementById('root')!

if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, <App />)
} else {
  createRoot(rootEl).render(<App />)
}

// Count WhatsApp clicks as GoatCounter events, the same event name the previous site used,
// so the daily visits report keeps separating clicks from pageviews.
type GoatCounter = { count?: (v: { path: string; title?: string; event?: boolean }) => void }

document.addEventListener(
  'click',
  (event) => {
    const target = event.target as Element | null
    const link = target?.closest?.('a[href*="wa.me"]')
    if (!link) return
    const counter = (window as unknown as { goatcounter?: GoatCounter }).goatcounter
    try {
      counter?.count?.({ path: 'whatsapp-click', title: 'WhatsApp', event: true })
    } catch {
      // counting must never block the click
    }
  },
  { capture: true },
)
