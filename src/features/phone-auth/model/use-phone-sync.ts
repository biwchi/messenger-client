import type { PhoneAuthForm } from './use-phone-auth-form'
import { useStore } from '@tanstack/react-form'
import { useEffect } from 'react'
import { countryCodes } from './country-codes'
import { useCountryByCode } from './use-country-by-code'

export function usePhoneSync(
  form: PhoneAuthForm,
) {
  const countryCode = useStore(form.store, state => state.values.countryCode)
  const phoneNumber = useStore(form.store, state => state.values.phoneNumber)
  const country = useCountryByCode(countryCode)

  useEffect(() => {
    if (!country) {
      return
    }

    if (!phoneNumber.startsWith(`+${country.dialCode}`)) {
      form.setFieldValue('phoneNumber', `+${country.dialCode} `)
    }
  }, [country])

  useEffect(() => {
    if (country && phoneNumber.startsWith(`+${country.dialCode}`)) {
      if (!phoneNumber.trim().startsWith('+7')) {
        return
      }
    }

    if (phoneNumber === '+') {
      form.setFieldValue('countryCode', '')
    }

    if (!country) {
      let foundedCode = countryCodes.find(code => phoneNumber.startsWith(`+${code.dialCode}`))

      // prefer us country code if phone number starts with +1
      if (phoneNumber.startsWith('+1')) {
        foundedCode = countryCodes.find(code => code.iso2 === 'us')
      }

      if (foundedCode) {
        form.setFieldValue('countryCode', foundedCode.iso2)
        form.setFieldValue('phoneNumber', `+${foundedCode.dialCode} `)
      }
    }

    // for ru and kz phone numbers
    if (phoneNumber.startsWith('+7')) {
      if (phoneNumber.replace(' ', '').startsWith('+79')) {
        form.setFieldValue('countryCode', 'RU')
      }
      else {
        form.setFieldValue('countryCode', 'KZ')
      }
    }
  }, [phoneNumber])

  return {
    country,
  }
}
