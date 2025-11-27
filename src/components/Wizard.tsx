import React, { useState } from 'react'

interface WizardStep {
  id: string | number
  title: string
  description?: string
  content: React.ReactNode
  isValid?: boolean
}

interface WizardProps {
  steps: WizardStep[]
  onComplete?: (data: Record<string, any>) => void
  className?: string
}

const Wizard: React.FC<WizardProps> = ({ 
  steps, 
  onComplete,
  className = ''
}) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<Record<string, any>>({})

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1)
    } else {
      onComplete?.(formData)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleDataChange = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  const isStepValid = steps[currentStep]?.isValid ?? true

  return (
    <div className={`bg-white rounded-lg shadow ${className}`}>
      {/* Progress bar */}
      <div className="px-6 pt-6">
        <div className="flex items-center">
          {steps.map((step, index) => {
            const isCompleted = index < currentStep
            const isCurrent = index === currentStep
            
            return (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center">
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    ${isCompleted ? 'bg-green-500 text-white' : ''}
                    ${isCurrent ? 'bg-blue-500 text-white border-2 border-blue-500' : ''}
                    ${!isCompleted && !isCurrent ? 'bg-white border-2 border-gray-300 text-gray-500' : ''}
                  `}>
                    {isCompleted ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className="text-sm font-medium">{index + 1}</span>
                    )}
                  </div>
                  <div className="mt-2 text-center max-w-24">
                    <p className={`text-xs font-medium ${isCurrent ? 'text-blue-600' : 'text-gray-900'}`}>
                      {step.title}
                    </p>
                  </div>
                </div>
                
                {index < steps.length - 1 && (
                  <div className={`flex-auto h-0.5 mx-4 ${
                    index < currentStep ? 'bg-green-500' : 'bg-gray-200'
                  }`}></div>
                )}
              </React.Fragment>
            )
          })}
        </div>
      </div>
      
      {/* Step content */}
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {steps[currentStep].title}
          </h2>
          {steps[currentStep].description && (
            <p className="mt-1 text-sm text-gray-500">
              {steps[currentStep].description}
            </p>
          )}
        </div>
        
        <div className="mb-8">
          {React.cloneElement(steps[currentStep].content as React.ReactElement, {
            formData,
            onDataChange: handleDataChange
          })}
        </div>
        
        {/* Navigation buttons */}
        <div className="flex justify-between">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Back
          </button>
          
          <button
            type="button"
            onClick={handleNext}
            disabled={!isStepValid}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentStep === steps.length - 1 ? 'Complete' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Wizard