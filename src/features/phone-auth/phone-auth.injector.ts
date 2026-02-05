import type { PhoneAuthStore } from './model/store/phone-auth.store'
import type { CompletePhoneAuthCommand } from './model/use-case'
import { createDi } from '@/shared/lib/react/create-di'

interface PhoneAuthDeps {
  completePhoneAuthCommand: CompletePhoneAuthCommand
  phoneAuthStore: PhoneAuthStore
}

export const { Injector: PhoneAuthInjector, useDi: usePhoneAuthService } = createDi<PhoneAuthDeps>()
