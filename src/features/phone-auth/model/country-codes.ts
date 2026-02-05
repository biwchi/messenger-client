import { allCountries } from 'country-telephone-data'

export interface CountryCode {
  iso2: string
  name: string
  dialCode: string
  emoji: string
  mask?: string
}

function getCountryEmojiFromIso2(iso2: string) {
  const offset = 127397
  const codePoints = [...iso2.toUpperCase()].map(char => (char.codePointAt(0) ?? 0) + offset)

  return String.fromCodePoint(...codePoints)
}

export const countryCodes: CountryCode[] = allCountries.map(country => ({
  iso2: country.iso2.toUpperCase(),
  name: country.name,
  dialCode: country.dialCode,
  mask: country.format,
  emoji: getCountryEmojiFromIso2(country.iso2),
}))
