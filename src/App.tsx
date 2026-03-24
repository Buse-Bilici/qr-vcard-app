import { QRCodeCanvas } from 'qrcode.react'
import {
  type ChangeEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  useMemo,
  useRef,
  useState,
} from 'react'
import { COUNTRY_DIAL_CODES, DEFAULT_COUNTRY_CODE } from './lib/countryDialCodes'
import {
  buildVCard3,
  defaultVcfFilename,
  type ContactInput,
} from './lib/vcard'
import { buildPreviewLinks } from './lib/urls'

const fieldClassName =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none ring-sky-500/40 transition focus:border-sky-500 focus:ring-2 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400'

const labelClassName =
  'text-sm font-medium text-slate-700 dark:text-slate-200'

const initialForm: ContactInput = {
  firstName: '',
  lastName: '',
  phoneCountryIso: DEFAULT_COUNTRY_CODE,
  phoneNational: '',
  email: '',
  company: '',
  title: '',
  website: '',
  instagram: '',
  linkedin: '',
  x: '',
  github: '',
  portfolio: '',
}

type SocialFieldKey =
  | 'website'
  | 'instagram'
  | 'linkedin'
  | 'x'
  | 'github'
  | 'portfolio'

const SOCIAL_TOGGLE_CONFIG: {
  key: SocialFieldKey
  label: string
  fieldLabel: string
}[] = [
  { key: 'website', label: 'Web sitesi alanını aç veya kapat', fieldLabel: 'Web sitesi' },
  { key: 'instagram', label: 'Instagram alanını aç veya kapat', fieldLabel: 'Instagram' },
  { key: 'linkedin', label: 'LinkedIn alanını aç veya kapat', fieldLabel: 'LinkedIn' },
  { key: 'x', label: 'X alanını aç veya kapat', fieldLabel: 'X (Twitter)' },
  { key: 'github', label: 'GitHub alanını aç veya kapat', fieldLabel: 'GitHub' },
  { key: 'portfolio', label: 'Portfolio alanını aç veya kapat', fieldLabel: 'Portfolio' },
]

const TextField = ({
  id,
  label,
  value,
  type = 'text',
  autoComplete,
  inputMode,
  placeholder,
  onChange,
}: {
  id: string
  label: string
  value: string
  type?: string
  autoComplete?: string
  inputMode?: HTMLAttributes<HTMLInputElement>['inputMode']
  placeholder?: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className={labelClassName}>
      {label}
    </label>
    <input
      id={id}
      name={id}
      type={type}
      value={value}
      onChange={onChange}
      autoComplete={autoComplete}
      inputMode={inputMode}
      placeholder={placeholder}
      className={fieldClassName}
    />
  </div>
)

const GlobeIcon = () => (
  <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"
      className="stroke-current"
      strokeWidth="1.5"
    />
    <path
      d="M2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10A15 15 0 0 1 12 2Z"
      className="stroke-current"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
)

const InstagramIcon = () => (
  <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.5 6.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM3 9h7v12H3V9Zm9 0h6.9v1.8h.1c1-1.8 3.2-2.8 5.3-2.8C26.8 9 29 12.5 29 17.2V21h-7v-3.4c0-3.2-.7-5.6-3.9-5.6-3.9 0-4.1 2.9-4.1 5.2V21h-7V9Z" />
  </svg>
)

const XIcon = () => (
  <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 3h3.204l-7.016 8.038L22 21h-6.438l-5.05-6.616L5.836 21H2.594l7.506-8.595L3 3h6.594l4.56 5.959L18.244 3Zm-1.12 16.2h1.778L7.02 4.8H5.14L17.124 19.2Z" />
  </svg>
)

const GitHubIcon = () => (
  <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.463 2 11.97c0 4.404 2.865 8.14 6.839 9.458.5.092.682-.216.682-.481 0-.238-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.578 9.578 0 0 1 12 6.835c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.378.203 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.107 22 16.373 22 11.969 22 6.463 17.522 2 12 2Z"
    />
  </svg>
)

const PortfolioIcon = () => (
  <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4 19.5V6a2 2 0 0 1 2-2h7l3 3v12.5M8 11h8M8 15h6"
      className="stroke-current"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
)

const socialIcon = (key: SocialFieldKey) => {
  switch (key) {
    case 'website':
      return <GlobeIcon />
    case 'instagram':
      return <InstagramIcon />
    case 'linkedin':
      return <LinkedInIcon />
    case 'x':
      return <XIcon />
    case 'github':
      return <GitHubIcon />
    case 'portfolio':
      return <PortfolioIcon />
    default:
      return null
  }
}

const App = () => {
  const [form, setForm] = useState<ContactInput>(initialForm)
  const [visibleSocial, setVisibleSocial] = useState<Record<SocialFieldKey, boolean>>({
    website: false,
    instagram: false,
    linkedin: false,
    x: false,
    github: false,
    portfolio: false,
  })
  const qrCanvasRef = useRef<HTMLCanvasElement>(null)
  const qrSectionRef = useRef<HTMLElement>(null)

  const vcardText = useMemo(() => buildVCard3(form), [form])

  const previewLinks = useMemo(() => buildPreviewLinks(form), [form])

  const nameLine = useMemo(
    () =>
      [form.firstName.trim(), form.lastName.trim()].filter(Boolean).join(' '),
    [form.firstName, form.lastName],
  )

  const headline = useMemo(() => {
    if (nameLine) return nameLine
    if (form.company.trim()) return form.company.trim()
    return 'Kartvizit önizlemesi'
  }, [nameLine, form.company])

  const showCompanyUnderTitle = useMemo(
    () => !!(form.company.trim() && nameLine),
    [form.company, nameLine],
  )

  const handleFieldChange =
    (field: keyof ContactInput) => (e: ChangeEvent<HTMLInputElement>) => {
      const { value } = e.target
      setForm((prev) => ({ ...prev, [field]: value }))
    }

  const handleCountryChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const iso = e.target.value
    setForm((prev) => ({ ...prev, phoneCountryIso: iso }))
  }

  const handleToggleSocial = (key: SocialFieldKey) => {
    setVisibleSocial((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSocialToggleKeyDown =
    (key: SocialFieldKey) => (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key !== 'Enter' && e.key !== ' ') return
      e.preventDefault()
      handleToggleSocial(key)
    }

  const triggerDownload = (href: string, filename: string) => {
    const a = document.createElement('a')
    a.href = href
    a.download = filename
    a.rel = 'noopener'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  const handleDownloadVcf = () => {
    const blob = new Blob([vcardText], { type: 'text/vcard;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    triggerDownload(url, defaultVcfFilename(form))
    URL.revokeObjectURL(url)
  }

  const handleDownloadQrPng = () => {
    const canvas = qrCanvasRef.current
    if (!canvas) return
    const href = canvas.toDataURL('image/png')
    const base = defaultVcfFilename(form).replace(/\.vcf$/i, '') || 'qr'
    triggerDownload(href, `${base}_qr.png`)
  }

  const handleDownloadQrJpg = () => {
    const canvas = qrCanvasRef.current
    if (!canvas) return
    const href = canvas.toDataURL('image/jpeg', 0.92)
    const base = defaultVcfFilename(form).replace(/\.vcf$/i, '') || 'qr'
    triggerDownload(href, `${base}_qr.jpg`)
  }

  const handleOluşturClick = () => {
    qrSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const handleOluşturKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    handleOluşturClick()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-sky-50/80 text-slate-900 dark:from-slate-950 dark:to-slate-900 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-sky-600 focus:px-3 focus:py-2 focus:text-white"
      >
        İçeriğe geç
      </a>
      <header className="border-b border-slate-200/80 bg-white/70 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
        <div className="mx-auto flex max-w-3xl flex-col gap-1 px-4 py-6 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400">
            QR-VCard
          </p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Dijital kartvizit oluştur
          </h1>
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Bilgilerin yalnızca tarayıcında işlenir; sunucuya gönderilmez. QR
            okutulduğunda çoğu telefon rehbere eklemeyi önerir.
          </p>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10"
      >
        <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,280px)] lg:items-start">
          <div className="flex flex-col gap-8">
            <section
              aria-labelledby="form-heading"
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950 sm:p-6"
            >
              <h2
                id="form-heading"
                className="text-lg font-semibold text-slate-900 dark:text-slate-100"
              >
                İletişim bilgileri
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Tüm alanlar isteğe bağlıdır. Web ve sosyal alanları ikonla aç.
              </p>
              <form
                className="mt-6 grid gap-4 sm:grid-cols-2"
                onSubmit={(e) => e.preventDefault()}
              >
                <TextField
                  id="firstName"
                  label="Ad"
                  value={form.firstName}
                  autoComplete="given-name"
                  onChange={handleFieldChange('firstName')}
                />
                <TextField
                  id="lastName"
                  label="Soyad"
                  value={form.lastName}
                  autoComplete="family-name"
                  onChange={handleFieldChange('lastName')}
                />

                <div className="flex flex-col gap-1.5 sm:col-span-2 sm:grid sm:grid-cols-[minmax(11rem,14rem)_1fr] sm:items-end sm:gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phoneCountryIso" className={labelClassName}>
                      Ülke / alan kodu
                    </label>
                    <select
                      id="phoneCountryIso"
                      name="phoneCountryIso"
                      value={form.phoneCountryIso}
                      onChange={handleCountryChange}
                      className={fieldClassName}
                    >
                      {COUNTRY_DIAL_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.name} ({c.dial})
                        </option>
                      ))}
                    </select>
                  </div>
                  <TextField
                    id="phoneNational"
                    label="Telefon numarası"
                    type="tel"
                    value={form.phoneNational}
                    autoComplete="tel-national"
                    inputMode="tel"
                    placeholder="Örn. 555 123 4567"
                    onChange={handleFieldChange('phoneNational')}
                  />
                </div>

                <TextField
                  id="email"
                  label="E-posta"
                  type="email"
                  value={form.email}
                  autoComplete="email"
                  onChange={handleFieldChange('email')}
                />
                <TextField
                  id="company"
                  label="Şirket"
                  value={form.company}
                  autoComplete="organization"
                  onChange={handleFieldChange('company')}
                />
                <TextField
                  id="title"
                  label="Unvan"
                  value={form.title}
                  autoComplete="organization-title"
                  onChange={handleFieldChange('title')}
                />
              </form>

              <div className="mt-8">
                <p id="social-help" className={`${labelClassName} mb-3`}>
                  Web ve sosyal linkler — alan eklemek için ikona tıkla
                </p>
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-labelledby="social-help"
                >
                  {SOCIAL_TOGGLE_CONFIG.map(({ key, label }) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleToggleSocial(key)}
                      onKeyDown={handleSocialToggleKeyDown(key)}
                      aria-label={label}
                      aria-pressed={visibleSocial[key]}
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                        visibleSocial[key]
                          ? 'border-sky-500 bg-sky-50 text-sky-700 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-300'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500'
                      }`}
                    >
                      {socialIcon(key)}
                    </button>
                  ))}
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {SOCIAL_TOGGLE_CONFIG.filter((s) => visibleSocial[s.key]).map(
                    ({ key, fieldLabel }) => (
                      <TextField
                        key={key}
                        id={key}
                        label={fieldLabel}
                        type="url"
                        value={form[key]}
                        inputMode="url"
                        placeholder={
                          key === 'instagram'
                            ? '@kullanici veya tam adres'
                            : key === 'x'
                              ? '@kullanici veya profil URL’si'
                              : 'https://…'
                        }
                        autoComplete="off"
                        onChange={handleFieldChange(key)}
                      />
                    ),
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleOluşturClick}
                  onKeyDown={handleOluşturKeyDown}
                  className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-sky-500 dark:hover:bg-sky-400"
                >
                  Oluştur
                </button>
                <button
                  type="button"
                  onClick={handleDownloadVcf}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  VCF indir
                </button>
              </div>
            </section>

            <section
              aria-labelledby="preview-heading"
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950 sm:p-6"
            >
              <h2
                id="preview-heading"
                className="text-lg font-semibold text-slate-900 dark:text-slate-100"
              >
                Önizleme
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                E-posta ve telefon için tıkla; web ve sosyal adresler yeni sekmede açılır.
              </p>
              <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {headline}
                </p>
                {form.title.trim() ? (
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {form.title.trim()}
                  </p>
                ) : null}
                {showCompanyUnderTitle ? (
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {form.company.trim()}
                  </p>
                ) : null}
                {previewLinks.length === 0 ? (
                  <p className="mt-3 text-sm text-slate-500 dark:text-slate-500">
                    Henüz tıklanabilir bağlantı yok; telefon, e-posta veya link ekleyin.
                  </p>
                ) : (
                  <ul className="mt-4 flex flex-col gap-2">
                    {previewLinks.map((link) => (
                      <li key={`${link.label}-${link.href}`}>
                        <a
                          href={link.href}
                          title={link.href}
                          {...(link.external
                            ? {
                                target: '_blank',
                                rel: 'noopener noreferrer',
                              }
                            : {})}
                          className="break-all text-sm font-medium text-sky-700 underline decoration-sky-300 underline-offset-2 hover:text-sky-800 hover:decoration-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
                        >
                          {link.external ? (
                            <>
                              <span className="text-slate-600 dark:text-slate-400">
                                {link.label}:{' '}
                              </span>
                              {link.href}
                            </>
                          ) : (
                            link.label
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          </div>

          <section
            ref={qrSectionRef}
            id="qr-card"
            aria-labelledby="qr-heading"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950 sm:p-6"
          >
            <h2
              id="qr-heading"
              className="text-lg font-semibold text-slate-900 dark:text-slate-100"
            >
              QR kod
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              vCard metnini içerir; güncellenir.
            </p>
            <div className="mt-5 flex justify-center rounded-xl bg-slate-50 p-4 dark:bg-slate-900/60">
              <QRCodeCanvas
                value={vcardText}
                size={220}
                level="M"
                includeMargin
                bgColor="#ffffff"
                fgColor="#0f172a"
                ref={qrCanvasRef}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownloadQrPng}
                className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 min-[400px]:flex-none dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
              >
                QR PNG
              </button>
              <button
                type="button"
                onClick={handleDownloadQrJpg}
                className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 min-[400px]:flex-none dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
              >
                QR JPG
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
