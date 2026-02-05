import { CompletePhoneAuthCommand, PhoneAuthStore } from '@/features/phone-auth/model'
import { PhoneAuthInjector } from '@/features/phone-auth/phone-auth.injector'
import { PhoneAuthForm } from '@/features/phone-auth/ui'
import { createModuleInjector } from '@/shared/lib/di'

const inject = createModuleInjector([
  CompletePhoneAuthCommand,
  PhoneAuthStore,
])

export function Login() {
  const completePhoneAuthCommand = inject(CompletePhoneAuthCommand)
  const phoneAuthStore = inject(PhoneAuthStore)

  return (
    <PhoneAuthInjector value={{ completePhoneAuthCommand, phoneAuthStore }}>
      <div className="flex flex-col items-center justify-center h-screen">
        <PhoneAuthForm />
      </div>
    </PhoneAuthInjector>
  )
}
