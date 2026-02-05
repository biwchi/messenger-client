import { revalidateLogic, useForm, useStore } from '@tanstack/react-form'
import { useEffect } from 'react'
import { object, string } from 'zod'
import { getCountryByCode, useCountryByCode } from './use-country-by-code'
import { formatPhoneByMask } from './use-phone-formatter'
import { usePhoneSync } from './use-phone-sync'

export interface PhoneAuthFormValues {
  countryCode: string
  phoneNumber: string
  code: string
}

const schema = object({
  countryCode: string().length(2).nonempty(),
  phoneNumber: string().nonempty(),
  code: string().nonempty().length(6),
}).check((ctx) => {
  const { countryCode, phoneNumber } = ctx.value

  const country = getCountryByCode(countryCode)

  if (!country?.mask) {
    return
  }

  const { isCompleted } = formatPhoneByMask(phoneNumber, country.mask)

  if (!isCompleted) {
    ctx.issues.push({
      path: ['phoneNumber'],
      code: 'custom',
      input: ctx.value.phoneNumber,
    })
  }
})

interface PhoneAuthFormOptions {
  onSubmit: (data: PhoneAuthFormValues) => Promise<unknown>
  onChange?: () => void
}

function _useForm({ onSubmit, onChange }: PhoneAuthFormOptions) {
  return useForm({
    defaultValues: {
      countryCode: 'RU',
      phoneNumber: '+7 ',
      code: '',
    } as PhoneAuthFormValues,
    validators: {
      onSubmit: schema,
    },
    validationLogic: revalidateLogic(),
    onSubmit: async (data) => {
      await onSubmit(data.value)
    },
    listeners: {
      onChange: () => {
        onChange?.()
      },
    },
  })
}

export type PhoneAuthForm = ReturnType<typeof _useForm>

export function usePhoneAuthForm(options: PhoneAuthFormOptions) {
  const form = _useForm(options)

  const countryCode = useStore(form.store, state => state.values.countryCode)
  const code = useStore(form.store, state => state.values.code)

  const country = useCountryByCode(countryCode)
  const isSubmitting = useStore(form.store, state => state.isSubmitting)

  usePhoneSync(form)

  const validatePhone = async () => {
    const deps = ['countryCode', 'phoneNumber'] as const

    await Promise.all(deps.map(name => form.validateField(name, 'submit')))

    return {
      isValid: deps.every(name => form.getFieldMeta(name)?.isValid),
      phoneNumber: form.getFieldValue('phoneNumber'),
      countryCode: form.getFieldValue('countryCode'),
    }
  }

  useEffect(() => {
    if (code) {
      form.handleSubmit()
    }
  }, [code])

  return {
    ...form,
    validatePhone,
    computed: {
      country,
      isSubmitting,
    },
  }
}
