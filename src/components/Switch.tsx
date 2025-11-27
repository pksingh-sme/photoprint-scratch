import React, { useState } from 'react'

interface SwitchProps {
  checked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  label?: string
  className?: string
}

const Switch: React.FC<SwitchProps> = ({ 
  checked = false,
  onChange,
  disabled = false,
  label,
  className = ''
}) => {
  const [isChecked, setIsChecked] = useState(checked)

  const handleChange = () => {
    if (disabled) return
    const newChecked = !isChecked
    setIsChecked(newChecked)
    onChange?.(newChecked)
  }

  return (
    <div className={`flex items-center ${className}`}>
      <button
        type="button"
        className={`
          relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
          ${isChecked ? 'bg-blue-600' : 'bg-gray-200'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        role="switch"
        aria-checked={isChecked}
        onClick={handleChange}
        disabled={disabled}
      >
        <span className="sr-only">Toggle</span>
        <span
          aria-hidden="true"
          className={`
            pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200
            ${isChecked ? 'translate-x-5' : 'translate-x-0'}
          `}
        />
      </button>
      {label && (
        <span 
          className={`ml-3 text-sm font-medium ${disabled ? 'text-gray-400' : 'text-gray-700'}`}
          onClick={() => !disabled && handleChange()}
        >
          {label}
        </span>
      )}
    </div>
  )
}

export default Switch