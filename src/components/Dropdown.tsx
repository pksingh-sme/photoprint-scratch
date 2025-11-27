import React, { useState, useRef, useEffect } from 'react'

interface DropdownItem {
  id: string | number
  label: string
  onClick?: () => void
  href?: string
  disabled?: boolean
}

interface DropdownProps {
  trigger: React.ReactNode
  items: DropdownItem[]
  className?: string
  align?: 'left' | 'right'
}

const Dropdown: React.FC<DropdownProps> = ({ 
  trigger, 
  items, 
  className = '',
  align = 'left'
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleTriggerClick = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      <div onClick={handleTriggerClick}>
        {trigger}
      </div>

      {isOpen && (
        <div 
          className={`origin-top-right absolute mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10 ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="options-menu"
        >
          <div className="py-1" role="none">
            {items.map((item) => (
              <div key={item.id}>
                {item.href ? (
                  <a
                    href={item.href}
                    className={`block px-4 py-2 text-sm ${
                      item.disabled 
                        ? 'text-gray-400 cursor-not-allowed' 
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                    role="menuitem"
                    onClick={(e) => {
                      if (item.disabled) {
                        e.preventDefault()
                        return
                      }
                      setIsOpen(false)
                      item.onClick?.()
                    }}
                  >
                    {item.label}
                  </a>
                ) : (
                  <button
                    type="button"
                    className={`block w-full text-left px-4 py-2 text-sm ${
                      item.disabled 
                        ? 'text-gray-400 cursor-not-allowed' 
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                    role="menuitem"
                    onClick={() => {
                      if (item.disabled) return
                      setIsOpen(false)
                      item.onClick?.()
                    }}
                    disabled={item.disabled}
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Dropdown