type WizardStepperProps = {
  currentStep: number;
};

const steps = ['Details', 'Photos', 'Generating', 'Preview'];

export function WizardStepper({ currentStep }: WizardStepperProps) {
  return (
    <div className="wizard-stepper" aria-label="Wizard steps">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const state = stepNumber === currentStep ? 'current' : stepNumber < currentStep ? 'done' : 'upcoming';

        return (
          <div className={`wizard-step wizard-step--${state}`} key={step}>
            <span>{stepNumber}</span>
            <strong>{step}</strong>
          </div>
        );
      })}
    </div>
  );
}
