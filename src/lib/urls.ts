import type { ContactInput } from './vcard'
import { getE164Phone } from './vcard'
import {
  normalizeGitHubUrl,
  normalizeInstagramUrl,
  normalizeLinkedInUrl,
  normalizePortfolioUrl,
  normalizeWebsiteUrl,
  normalizeXUrl,
} from './normalizeLinks'

export type PreviewLink = {
  label: string
  href: string
  external: boolean
}

export const buildPreviewLinks = (c: ContactInput): PreviewLink[] => {
  const out: PreviewLink[] = []

  const phone = getE164Phone(c)
  if (phone) {
    const telDigits = phone.replace(/\s/g, '')
    out.push({
      label: phone,
      href: `tel:${telDigits}`,
      external: false,
    })
  }

  const email = c.email.trim()
  if (email) {
    out.push({
      label: email,
      href: `mailto:${email}`,
      external: false,
    })
  }

  const pairs: [string, string | null][] = [
    ['Web sitesi', normalizeWebsiteUrl(c.website)],
    ['Instagram', normalizeInstagramUrl(c.instagram)],
    ['LinkedIn', normalizeLinkedInUrl(c.linkedin)],
    ['X', normalizeXUrl(c.x)],
    ['GitHub', normalizeGitHubUrl(c.github)],
    ['Portfolio', normalizePortfolioUrl(c.portfolio)],
  ]

  for (const [label, href] of pairs) {
    if (href) out.push({ label, href, external: true })
  }

  return out
}
