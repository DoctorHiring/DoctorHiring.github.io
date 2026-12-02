/* Best-effort clickjacking guard: GitHub Pages cannot send X-Frame-Options or
   a CSP frame-ancestors header, so refuse to render inside another site's frame. */
(function () {
  try {
    if (window.top === window.self) return
    try {
      if (window.top.location.href) { window.top.location = window.self.location.href; return }
    } catch (e) {}
    document.documentElement.style.display = 'none'
  } catch (e) {}
})()
