import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/shared/ui/field'

interface Props {
  code: React.ReactNode
  retryAtFormatted: string | null
  onResend: () => void
}

export function StepOtp({
  code,
  retryAtFormatted,
  onResend,
}: Props) {
  return (
    <FieldGroup className="flex flex-col items-center">
      <Field className="w-fit">
        <FieldLabel>
          Verification code
        </FieldLabel>

        {code}
      </Field>

      <FieldDescription>
        Didn&apos;t receive the code?
        {' '}
        <button
          className="data-[disabled=false]:underline data-[disabled=false]:hover:text-primary disabled:opacity-50"
          disabled={!!retryAtFormatted}
          type="button"
          onClick={onResend}
        >
          Resend
          {' '}
          {retryAtFormatted && `(${retryAtFormatted})`}
        </button>
      </FieldDescription>
    </FieldGroup>
  )
}
