import type { CountryCode } from '../model/country-codes'
import { reatomComponent } from '@reatom/react'
import { PenLine } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from '@/shared/ui/combobox'
import { FieldError } from '@/shared/ui/field'
import { Input } from '@/shared/ui/input'
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/shared/ui/input-otp'
import { countryCodes } from '../model/country-codes'
import { usePhoneAuthForm } from '../model/use-phone-auth-form'
import { usePhoneAuthFormSteps } from '../model/use-phone-auth-form-steps'
import { usePhoneFormatter } from '../model/use-phone-formatter'
import { usePhoneAuthService } from '../phone-auth.injector'
import { PhoneAuthFormView } from './phone-auth-form-view'
import { StepOtp } from './step-otp'
import { StepPhone } from './step-phone'

export const PhoneAuthForm = reatomComponent(() => {
  const {
    completePhoneAuthCommand,
    phoneAuthStore: { sendCode, resendCode, retryAtFormatted },
  } = usePhoneAuthService()

  const steps = usePhoneAuthFormSteps()
  const form = usePhoneAuthForm({
    onSubmit: async (data) => {
      await completePhoneAuthCommand.execute({
        phone: data.phoneNumber,
        code: Number(data.code),
        countryCode: data.countryCode,
      })
    },
    onChange: () => {
      completePhoneAuthCommand.error.set(undefined)
      sendCode.error.set(undefined)
    },
  })

  const phoneFormatter = usePhoneFormatter(form.computed.country?.mask)

  async function nextFromPhone() {
    const { isValid, phoneNumber, countryCode } = await form.validatePhone()

    if (isValid) {
      await sendCode({
        phone: phoneNumber,
        countryCode,
      })

      steps.goNext()
    }
  }

  if (steps.step === 'phone') {
    return (
      <PhoneAuthFormView
        title="Messenger"
        description="Please confirm your country code and enter your phone number."
      >
        <StepPhone
          countryCode={(
            <form.Field
              name="countryCode"
              children={field => (
                <div>
                  <Combobox
                    items={countryCodes}
                    value={form.computed.country}
                    itemToStringLabel={item => (
                      item ? `${item.emoji} ${item.name}` : ''
                    )}
                    onValueChange={v => field.handleChange(v?.iso2 ?? '')}
                  >
                    <ComboboxInput
                      placeholder="Country"
                      aria-invalid={!field.state.meta.isValid ? 'true' : 'false'}
                    />

                    <ComboboxContent>
                      <ComboboxList>
                        {((country: CountryCode) => (
                          <ComboboxItem
                            key={country.iso2}
                            value={country}
                            className="flex items-center justify-between"
                          >
                            <div className="flex items-center gap-1">
                              <span>{country.emoji}</span>
                              <span>{country.name}</span>
                            </div>

                            <span className="text-muted-foreground">
                              +
                              {country.dialCode}
                            </span>
                          </ComboboxItem>
                        ))}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                </div>
              )}
            />
          )}

          phoneNumber={(
            <form.Field
              name="phoneNumber"
              children={field => (
                <>
                  <Input
                    placeholder="Your phone number"
                    value={field.state.value}
                    aria-invalid={!field.state.meta.isValid ? 'true' : 'false'}
                    onChange={(e) => {
                      field.handleChange(phoneFormatter(e.target.value))
                    }}
                  />

                  {sendCode.error() && (
                    <FieldError>
                      {sendCode.error()?.summary}
                    </FieldError>
                  )}
                </>
              )}
            />
          )}

          submit={(
            <Button
              className="w-full"
              size="lg"
              onClick={nextFromPhone}
              disabled={sendCode.pending() > 0}
            >
              Continue
            </Button>
          )}
        />
      </PhoneAuthFormView>
    )
  }

  else {
    return (
      <PhoneAuthFormView
        title="Verification code"
        description={(
          <div className="flex items-center gap-1">
            <span>
              We sent a 6-digit code to
            </span>
            {' '}
            <span className="flex items-center gap-1">
              <span className="font-bold">
                <form.Subscribe
                  selector={state => state.values.phoneNumber}
                  children={phoneNumber => phoneNumber}
                />
              </span>
              <Button
                variant="link"
                size="icon-xs"
                onClick={() => steps.goPrevious()}
              >
                <PenLine className="size-4" />
              </Button>
            </span>
          </div>
        )}
      >
        <StepOtp
          retryAtFormatted={retryAtFormatted()}
          onResend={() => resendCode({
            phone: form.getFieldValue('phoneNumber'),
            countryCode: form.getFieldValue('countryCode'),
          })}
          code={(
            <form.Field
              name="code"
              children={field => (
                <>
                  <InputOTP
                    maxLength={6}
                    disabled={form.computed.isSubmitting}
                    containerClassName="gap-2"
                    value={field.state.value}
                    onChange={e => field.handleChange(e)}
                  >
                    <InputOTPGroup
                      className="gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border"
                    >
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                    </InputOTPGroup>

                    <InputOTPSeparator />

                    <InputOTPGroup
                      className="gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border"
                    >

                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>

                  {completePhoneAuthCommand.error() && (
                    <FieldError>
                      {completePhoneAuthCommand.error()?.summary}
                    </FieldError>
                  )}
                </>
              )}
            />
          )}
        />
      </PhoneAuthFormView>
    )
  }
})
