import '../style/Stepper.css'

function StepperForm({ steps, currentStep }) {
  return (
    <div className="stepper">
      {steps.map((label, index) => {
        
        const isDone    = index < currentStep   
        const isActive  = index === currentStep 

        return (
          <div className="stepper-item" key={label}>
            {/* Step circle */}
            <div
              className={`stepper-circle
                ${isDone   ? 'stepper-circle--done'   : ''}
                ${isActive ? 'stepper-circle--active' : ''}
              `}
            >
              {/* Show a ✓ tick for completed steps, number otherwise */}
              {isDone ? '✓' : index + 1}
            </div>

            {/* Step label */}
            <div className={`stepper-label ${isActive ? 'stepper-label--active' : ''}`}>
              {label}
            </div>

            {/* Draw a connecting line between steps (not after last one) */}
            {index < steps.length - 1 && (
              <div className={`stepper-line ${isDone ? 'stepper-line--done' : ''}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}

export default StepperForm