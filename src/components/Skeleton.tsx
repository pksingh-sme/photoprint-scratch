import React from 'react'

interface SkeletonProps {
  width?: string | number
  height?: string | number
  circle?: boolean
  className?: string
  count?: number
}

const Skeleton: React.FC<SkeletonProps> = ({ 
  width,
  height,
  circle = false,
  className = '',
  count = 1
}) => {
  const skeletonStyle = {
    width: width ? (typeof width === 'number' ? `${width}px` : width) : undefined,
    height: height ? (typeof height === 'number' ? `${height}px` : height) : undefined,
    borderRadius: circle ? '50%' : '0.375rem'
  }

  const skeletons = Array.from({ length: count }, (_, index) => (
    <div
      key={index}
      className={`bg-gray-200 animate-pulse ${className}`}
      style={skeletonStyle}
    ></div>
  ))

  return <>{skeletons}</>
}

export default Skeleton