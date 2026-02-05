import { useMemo } from 'react'
import { countryCodes } from './country-codes'

export function getCountryByCode(countryCode: string) {
  return countryCodes.find(country => country.iso2 === countryCode) ?? null
}

export function useCountryByCode(countryCode: string) {
  return useMemo(() => {
    return getCountryByCode(countryCode)
  }, [countryCode])
}
