import React, { useState } from 'react'

interface CounterProps {
  initialValue?: number
  min?: number
  max?: number
  step?: number
  onChange?: (value: number) => void
  className?: string
}

const Counter: React.FC<CounterProps> = ({ 
  initialValue = 0,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  className = ''
}) => {
  const [count, setCount] = useState(initialValue)

  const increment = () => {
    const newValue = Math.min(count + step, max)
    setCount(newValue)
    onChange?.(newValue)
  }

  const decrement = () => {
    const newValue = Math.max(count - step, min)
    setCount(newValue)
    onChange?.(newValue)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10)
    if (!isNaN(value)) {
      const clampedValue = Math.min(Math.max(value, min), max)
      setCount(clampedValue)
      onChange?.(clampedValue)
    }
  }

  return (
    <div className={`flex items-center ${className}`}>
      <button
        type="button"
        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={decrement}
        disabled={count <= min}
        aria-label="Decrease"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
        </svg>
      </button>
      
      <input
        type="number"
        value={count}
        onChange={handleInputChange}
        min={min}
        max={max}
        className="mx-2 w-16 text-center border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
        aria-label="Counter value"
      />
      
      <button
        type="button"
        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={increment}
        disabled={count >= max}
        aria-label="Increase"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </button>
    </div>
  )
}

export default Counter