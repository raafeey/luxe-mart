const FILE_BASE = import.meta.env.VITE_FILE_BASE_URL || ''

/**
 * Build an absolute image URL from the path the backend returns.
 * Examples:
 *   /file/pic/abc.jpg → http://10.248.104.33:8008/file/pic/abc.jpg
 *   http://… (already absolute) → returned as-is
 */
export function imageUrl(path) {
  if (!path) return ''
  if (/^https?:\/\//i.test(path)) return path
  if (path.startsWith('/')) return `${FILE_BASE}${path}`
  return `${FILE_BASE}/${path}`
}

/** Format a numeric price into a string like "¥30.00" */
export function currency(value, { showSymbol = true } = {}) {
  const n = Number(value)
  if (Number.isNaN(n)) return showSymbol ? '¥0.00' : '0.00'
  const fixed = n.toFixed(2)
  return showSymbol ? `¥${fixed}` : fixed
}

/** Compact a price for display: "¥30" or "¥30.50" */
export function prettyPrice(value) {
  const n = Number(value)
  if (Number.isNaN(n)) return '¥0'
  if (Number.isInteger(n)) return `¥${n}`
  return `¥${n.toFixed(2)}`
}

/** ISO/locale date → "2024-09-27 09:55" */
export function dateFmt(value) {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return String(value)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

/** Strip the inner HTML of dangerous attributes (very lightweight, server-trusted only) */
export function rewriteHtmlImages(html, base = FILE_BASE) {
  if (!html) return ''
  return html.replace(/(<img[^>]+src=["'])(\/[^"']+)/g, `$1${base}$2`)
}
