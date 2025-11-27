import React from 'react'

interface AvatarProps {
  src?: string
  alt?: string
  name?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  onClick?: () => void
}

const Avatar: React.FC<AvatarProps> = ({ 
  src, 
  alt = '', 
  name, 
  size = 'md',
  className = '',
  onClick
}) => {
  const sizeClasses = {
    xs: 'h-6 w-6 text-xs',
    sm: 'h-8 w-8 text-sm',
    md: 'h-10 w-10 text-base',
    lg: 'h-12 w-12 text-lg',
    xl: 'h-16 w-16 text-xl'
  }

  const getInitials = (name: string = ''): string => {
    const names = name.split(' ')
    let initials = names[0].substring(0, 1).toUpperCase()
    
    if (names.length > 1) {
      initials += names[names.length - 1].substring(0, 1).toUpperCase()
    }
    
    return initials
  }

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`rounded-full object-cover ${sizeClasses[size]} ${className} ${onClick ? 'cursor-pointer' : ''}`}
        onClick={onClick}
      />
    )
  }

  return (
    <div 
      className={`rounded-full bg-blue-500 flex items-center justify-center text-white font-medium ${sizeClasses[size]} ${className} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      {name ? getInitials(name) : '?'}
    </div>
  )
}

export default Avatar