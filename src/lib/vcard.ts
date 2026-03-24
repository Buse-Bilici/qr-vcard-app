import { COUNTRY_DIAL_CODES } from './countryDialCodes'
import {
  normalizeGitHubUrl,
  normalizeInstagramUrl,
  normalizeLinkedInUrl,
  normalizePortfolioUrl,
  normalizeWebsiteUrl,
  normalizeXUrl,
} from './normalizeLinks'

export type ContactInput = {
  firstName: string
  lastName: string
  phoneCountryIso: string
  phoneNational: string
  email: string
  company: string
  title: string
  website: string
  instagram: string
  linkedin: string
  x: string
  github: string
  portfolio: string
}

const escapeText = (value: string): string =>
  value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')

export const getE164Phone = (c: ContactInput): string => {
  const row = COUNTRY_DIAL_CODES.find((item) => item.code === c.phoneCountryIso)
  if (!row) return ''
  const dialDigits = row.dial.replace(/\D/g, '')
  const nat = c.phoneNational.replace(/\D/g, '')
  if (!dialDigits || !nat) return ''
  return `+${dialDigits}${nat}`
}

const buildFormattedName = (c: ContactInput): string => {
  const name = [c.firstName.trim(), c.lastName.trim()].filter(Boolean).join(' ')
  if (name) return name
  if (c.company.trim()) return c.company.trim()
  return 'Kartvizit'
}

const pushUrlLine = (lines: string[], url: string | null) => {
  if (!url) return
  lines.push(`URL:${escapeText(url)}`)
}

export const buildVCard3 = (c: ContactInput): string => {
  const lines: string[] = ['BEGIN:VCARD', 'VERSION:3.0']

  const fn = buildFormattedName(c)
  lines.push(`FN:${escapeText(fn)}`)

  const family = escapeText(c.lastName.trim())
  const given = escapeText(c.firstName.trim())
  const nValue = [family, given, '', '', ''].join(';')
  lines.push(`N:${nValue}`)

  const phone = getE164Phone(c)
  if (phone) {
    lines.push(`TEL;TYPE=CELL:${escapeText(phone)}`)
  }
  if (c.email.trim()) {
    lines.push(`EMAIL;TYPE=INTERNET:${escapeText(c.email.trim())}`)
  }
  if (c.company.trim()) {
    lines.push(`ORG:${escapeText(c.company.trim())}`)
  }
  if (c.title.trim()) {
    lines.push(`TITLE:${escapeText(c.title.trim())}`)
  }

  pushUrlLine(lines, normalizeWebsiteUrl(c.website))
  pushUrlLine(lines, normalizeInstagramUrl(c.instagram))
  pushUrlLine(lines, normalizeLinkedInUrl(c.linkedin))
  pushUrlLine(lines, normalizeXUrl(c.x))
  pushUrlLine(lines, normalizeGitHubUrl(c.github))
  pushUrlLine(lines, normalizePortfolioUrl(c.portfolio))

  lines.push('END:VCARD')
  return lines.join('\r\n')
}

const slugifyFilenamePart = (value: string): string => {
  const t = value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
  return t || 'kisi'
}

export const defaultVcfFilename = (c: ContactInput): string => {
  const first = slugifyFilenamePart(c.firstName)
  const last = slugifyFilenamePart(c.lastName)
  if (!c.firstName.trim() && !c.lastName.trim()) return 'kisi.vcf'
  if (!c.lastName.trim()) return `${first}.vcf`
  if (!c.firstName.trim()) return `${last}.vcf`
  return `${first}_${last}.vcf`
}
