import React from 'react'

interface PriceProps {
  amount: number
  currency?: string
  decimals?: number
  className?: string
  originalAmount?: number
  frequency?: string
}

const Price: React.FC<PriceProps> = ({ 
  amount, 
  currency = 'USD',
  decimals = 2,
  className = '',
  originalAmount,
  frequency
}) => {
  const formatPrice = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value)
  }

  const isDiscounted = originalAmount && originalAmount > amount

  return (
    <div className={`flex items-baseline ${className}`}>
      <span className={`font-semibold ${isDiscounted ? 'text-red-600' : 'text-gray-900'}`}>
        {formatPrice(amount)}
      </span>
      {isDiscounted && (
        <span className="ml-2 text-sm text-gray-500 line-through">
          {formatPrice(originalAmount)}
        </span>
      )}
      {frequency && (
        <span className="ml-1 text-sm text-gray-500">
          /{frequency}
        </span>
      )}
    </div>
  )
}

export default Price