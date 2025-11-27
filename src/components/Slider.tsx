import React, { useState, useRef, useEffect } from 'react'

interface SliderProps {
  min?: number
  max?: number
  step?: number
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
  className?: string
  showValue?: boolean
}

const Slider: React.FC<SliderProps> = ({ 
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue = 0,
  onChange,
  className = '',
  showValue = false
}) => {
  const [currentValue, setCurrentValue] = useState(value ?? defaultValue)
  const sliderRef = useRef<HTMLDivElement>(null)
  const isControlled = value !== undefined

  const updateValue = (newValue: number) => {
    const clampedValue = Math.min(Math.max(newValue, min), max)
    if (!isControlled) {
      setCurrentValue(clampedValue)
    }
    onChange?.(clampedValue)
  }

  const handleSliderClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sliderRef.current) return
    
    const rect = sliderRef.current.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    const newValue = min + percent * (max - min)
    
    // Round to nearest step
    const steppedValue = Math.round(newValue / step) * step
    updateValue(steppedValue)
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault()
    handleSliderClick(e)
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      handleSliderClick(moveEvent as any)
    }
    
    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
    
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  // Update internal state when controlled value changes
  useEffect(() => {
    if (isControlled && value !== undefined) {
      setCurrentValue(value)
    }
  }, [value, isControlled])

  const percentage = ((currentValue - min) / (max - min)) * 100

  return (
    <div className={className}>
      <div className="flex items-center">
        <div 
          ref={sliderRef}
          className="relative w-full h-2 bg-gray-200 rounded-full cursor-pointer"
          onClick={handleSliderClick}
          onMouseDown={handleMouseDown}
        >
          <div 
            className="absolute top-0 left-0 h-full bg-blue-600 rounded-full"
            style={{ width: `${percentage}%` }}
          ></div>
          <div
            className="absolute top-1/2 w-4 h-4 bg-white border-2 border-blue-600 rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow"
            style={{ left: `${percentage}%` }}
          ></div>
        </div>
        {showValue && (
          <span className="ml-4 text-sm font-medium text-gray-700 min-w-10">
            {currentValue}
          </span>
        )}
      </div>
    </div>
  )
}

export default Slider