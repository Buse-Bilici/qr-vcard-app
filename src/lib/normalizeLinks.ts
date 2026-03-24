const withHttps = (raw: string): string | null => {
  const t = raw.trim()
  if (!t) return null
  if (/^https?:\/\//i.test(t)) return t
  return `https://${t}`
}

export const normalizeWebsiteUrl = (raw: string): string | null => withHttps(raw)

export const normalizeInstagramUrl = (raw: string): string | null => {
  const t = raw.trim()
  if (!t) return null
  if (/^https?:\/\//i.test(t)) return t
  if (/instagram\.com/i.test(t)) return withHttps(t)
  const handle = t.replace(/^@+/, '').replace(/^\/+/, '').split('/')[0]
  if (!handle) return null
  return `https://instagram.com/${handle}`
}

export const normalizeLinkedInUrl = (raw: string): string | null => {
  const t = raw.trim()
  if (!t) return null
  if (/^https?:\/\//i.test(t)) return t
  if (/linkedin\.com/i.test(t)) return withHttps(t)
  const path = t.replace(/^\/+/, '')
  if (/^in\//i.test(path) || /^company\//i.test(path)) {
    return `https://linkedin.com/${path}`
  }
  return `https://linkedin.com/in/${path.replace(/^in\//i, '')}`
}

export const normalizeXUrl = (raw: string): string | null => {
  const t = raw.trim()
  if (!t) return null
  if (/^https?:\/\//i.test(t)) return t
  if (/(^|\.)x\.com\b/i.test(t) || /twitter\.com/i.test(t)) return withHttps(t)
  const handle = t.replace(/^@+/, '').replace(/^\/+/, '')
  if (!handle) return null
  return `https://x.com/${handle}`
}

export const normalizeGitHubUrl = (raw: string): string | null => {
  const t = raw.trim()
  if (!t) return null
  if (/^https?:\/\//i.test(t)) return t
  if (/github\.com/i.test(t)) return withHttps(t)
  const user = t.replace(/^@+/, '').replace(/^\/+/, '').split('/')[0]
  if (!user) return null
  return `https://github.com/${user}`
}

export const normalizePortfolioUrl = (raw: string): string | null =>
  withHttps(raw)
