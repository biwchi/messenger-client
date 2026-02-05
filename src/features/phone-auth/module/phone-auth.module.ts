import { createModule } from '@/shared/lib/di'
import { CompletePhoneAuthCommand, PhoneAuthStore } from '../model'

export const phoneAuthModule = createModule(({ bind }) => {
  bind(PhoneAuthStore).toSelf().inSingletonScope()
  bind(CompletePhoneAuthCommand).toSelf().inSingletonScope()
})
