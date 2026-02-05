import { Field, FieldGroup, FieldLabel } from '@/shared/ui/field'

interface Props {
  countryCode: React.ReactNode
  phoneNumber: React.ReactNode
  submit: React.ReactNode
}

export function StepPhone({
  countryCode,
  phoneNumber,
  submit,
}: Props) {
  return (
    <FieldGroup>
      <Field>
        <FieldLabel>
          Country code
        </FieldLabel>

        {countryCode}
      </Field>

      <Field>
        <FieldLabel>
          Phone number
        </FieldLabel>

        {phoneNumber}
      </Field>

      <Field>
        {submit}
      </Field>
    </FieldGroup>

  )
}
