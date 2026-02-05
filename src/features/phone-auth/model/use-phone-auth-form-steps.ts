import { useState } from 'react'

export type PhoneAuthFormStep = 'phone' | 'code'

const steps: PhoneAuthFormStep[] = ['phone', 'code']
export function usePhoneAuthFormSteps() {
  const [stepIndex, setStepIndex] = useState(0)

  const step = steps[stepIndex]

  return {
    step,
    goNext: () => {
      if (stepIndex < steps.length - 1) {
        setStepIndex(stepIndex + 1)
      }
    },
    goPrevious: () => {
      if (stepIndex > 0) {
        setStepIndex(stepIndex - 1)
      }
    },
  }
}
