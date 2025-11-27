import React, { createContext, useContext, useState, ReactNode } from 'react'

interface ZoomContextType {
  zoomLevel: number
  setZoomLevel: (zoom: number) => void
  handleZoomIn: () => void
  handleZoomOut: () => void
  resetZoom: () => void
}

const ZoomContext = createContext<ZoomContextType | undefined>(undefined)

interface ZoomProviderProps {
  children: ReactNode
}

export const ZoomProvider: React.FC<ZoomProviderProps> = ({ children }) => {
  const [zoomLevel, setZoomLevel] = useState(100)

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 10, 200))
  }

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 10, 50))
  }

  const resetZoom = () => {
    setZoomLevel(100)
  }

  return (
    <ZoomContext.Provider value={{ 
      zoomLevel, 
      setZoomLevel,
      handleZoomIn, 
      handleZoomOut,
      resetZoom
    }}>
      {children}
    </ZoomContext.Provider>
  )
}

export const useZoom = () => {
  const context = useContext(ZoomContext)
  if (context === undefined) {
    throw new Error('useZoom must be used within a ZoomProvider')
  }
  return context
}