export type CountryDial = {
  code: string
  name: string
  dial: string
}

/** ISO ülke kodu, görünen ad, uluslararası alan kodu (+…) */
export const COUNTRY_DIAL_CODES: CountryDial[] = [
  { code: 'TR', name: 'Türkiye', dial: '+90' },
  { code: 'US', name: 'ABD', dial: '+1' },
  { code: 'GB', name: 'Birleşik Krallık', dial: '+44' },
  { code: 'DE', name: 'Almanya', dial: '+49' },
  { code: 'FR', name: 'Fransa', dial: '+33' },
  { code: 'IT', name: 'İtalya', dial: '+39' },
  { code: 'ES', name: 'İspanya', dial: '+34' },
  { code: 'NL', name: 'Hollanda', dial: '+31' },
  { code: 'BE', name: 'Belçika', dial: '+32' },
  { code: 'AT', name: 'Avusturya', dial: '+43' },
  { code: 'CH', name: 'İsviçre', dial: '+41' },
  { code: 'SE', name: 'İsveç', dial: '+46' },
  { code: 'NO', name: 'Norveç', dial: '+47' },
  { code: 'DK', name: 'Danimarka', dial: '+45' },
  { code: 'FI', name: 'Finlandiya', dial: '+358' },
  { code: 'PL', name: 'Polonya', dial: '+48' },
  { code: 'CZ', name: 'Çekya', dial: '+420' },
  { code: 'GR', name: 'Yunanistan', dial: '+30' },
  { code: 'PT', name: 'Portekiz', dial: '+351' },
  { code: 'IE', name: 'İrlanda', dial: '+353' },
  { code: 'RO', name: 'Romanya', dial: '+40' },
  { code: 'BG', name: 'Bulgaristan', dial: '+359' },
  { code: 'HR', name: 'Hırvatistan', dial: '+385' },
  { code: 'RS', name: 'Sırbistan', dial: '+381' },
  { code: 'BA', name: 'Bosna-Hersek', dial: '+387' },
  { code: 'AL', name: 'Arnavutluk', dial: '+355' },
  { code: 'MK', name: 'Kuzey Makedonya', dial: '+389' },
  { code: 'CY', name: 'Kıbrıs', dial: '+357' },
  { code: 'AZ', name: 'Azerbaycan', dial: '+994' },
  { code: 'GE', name: 'Gürcistan', dial: '+995' },
  { code: 'AM', name: 'Ermenistan', dial: '+374' },
  { code: 'IQ', name: 'Irak', dial: '+964' },
  { code: 'IR', name: 'İran', dial: '+98' },
  { code: 'SA', name: 'Suudi Arabistan', dial: '+966' },
  { code: 'AE', name: 'BAE', dial: '+971' },
  { code: 'EG', name: 'Mısır', dial: '+20' },
  { code: 'IL', name: 'İsrail', dial: '+972' },
  { code: 'RU', name: 'Rusya', dial: '+7' },
  { code: 'UA', name: 'Ukrayna', dial: '+380' },
  { code: 'KZ', name: 'Kazakistan', dial: '+7' },
  { code: 'IN', name: 'Hindistan', dial: '+91' },
  { code: 'CN', name: 'Çin', dial: '+86' },
  { code: 'JP', name: 'Japonya', dial: '+81' },
  { code: 'KR', name: 'Güney Kore', dial: '+82' },
  { code: 'AU', name: 'Avustralya', dial: '+61' },
  { code: 'NZ', name: 'Yeni Zelanda', dial: '+64' },
  { code: 'CA', name: 'Kanada', dial: '+1' },
  { code: 'BR', name: 'Brezilya', dial: '+55' },
  { code: 'MX', name: 'Meksika', dial: '+52' },
  { code: 'AR', name: 'Arjantin', dial: '+54' },
  { code: 'ZA', name: 'Güney Afrika', dial: '+27' },
  { code: 'NG', name: 'Nijerya', dial: '+234' },
  { code: 'PK', name: 'Pakistan', dial: '+92' },
  { code: 'BD', name: 'Bangladeş', dial: '+880' },
  { code: 'ID', name: 'Endonezya', dial: '+62' },
  { code: 'MY', name: 'Malezya', dial: '+60' },
  { code: 'SG', name: 'Singapur', dial: '+65' },
  { code: 'TH', name: 'Tayland', dial: '+66' },
  { code: 'VN', name: 'Vietnam', dial: '+84' },
  { code: 'PH', name: 'Filipinler', dial: '+63' },
].sort((a, b) => {
  if (a.code === 'TR') return -1
  if (b.code === 'TR') return 1
  return a.name.localeCompare(b.name, 'tr')
})

export const DEFAULT_COUNTRY_CODE = 'TR'
