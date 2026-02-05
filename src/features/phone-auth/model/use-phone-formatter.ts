import { useMemo } from 'react'

export function formatPhoneByMask(phoneNumber: string, mask: string) {
  const digits = phoneNumber.replace(/\D/g, '')
  const cleaned = digits.startsWith('+') ? digits.slice(1) : digits

  if (!cleaned.length) {
    return {
      formatted: phoneNumber,
      isFilled: false,
    }
  }

  let result = ''
  let phoneIndex = 0

  for (let i = 0; i < mask.length; i++) {
    const char = mask[i]

    if (phoneIndex >= cleaned.length) {
      break
    }

    if (char === '.') {
      result += cleaned[phoneIndex++]
    }
    else {
      result += char
    }
  }

  const isCompleted = cleaned.length >= (mask.split('.').length - 1)

  return {
    formatted: result,
    isCompleted,
  }
}

export function usePhoneFormatter(mask?: string) {
  return useMemo(() => {
    if (!mask) {
      return (phoneNumber: string) => phoneNumber
    }

    return (phoneNumber: string) => formatPhoneByMask(phoneNumber, mask).formatted
  }, [mask])
}
