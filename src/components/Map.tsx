import React, { useState, useRef, useEffect } from 'react'

interface MapMarker {
  id: string | number
  lat: number
  lng: number
  title?: string
  description?: string
  icon?: React.ReactNode
}

interface MapProps {
  center?: { lat: number; lng: number }
  zoom?: number
  markers?: MapMarker[]
  className?: string
  onMarkerClick?: (marker: MapMarker) => void
  onMapClick?: (lat: number, lng: number) => void
}

const Map: React.FC<MapProps> = ({ 
  center = { lat: 0, lng: 0 },
  zoom = 10,
  markers = [],
  className = '',
  onMarkerClick,
  onMapClick
}) => {
  const [mapCenter, setMapCenter] = useState(center)
  const [mapZoom, setMapZoom] = useState(zoom)
  const mapRef = useRef<HTMLDivElement>(null)

  // In a real implementation, you would use a mapping library like Google Maps or Mapbox
  // For this example, we'll create a simple SVG-based map

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mapRef.current) return
    
    const rect = mapRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    // Convert pixel coordinates to lat/lng (simplified)
    const lat = mapCenter.lat + (rect.height / 2 - y) / 10000
    const lng = mapCenter.lng + (x - rect.width / 2) / 10000
    
    onMapClick?.(lat, lng)
  }

  const handleMarkerClick = (marker: MapMarker, e: React.MouseEvent) => {
    e.stopPropagation()
    onMarkerClick?.(marker)
  }

  // Convert lat/lng to pixel coordinates (simplified)
  const latLngToPixel = (lat: number, lng: number) => {
    if (!mapRef.current) return { x: 0, y: 0 }
    
    const rect = mapRef.current.getBoundingClientRect()
    const x = rect.width / 2 + (lng - mapCenter.lng) * 10000
    const y = rect.height / 2 - (lat - mapCenter.lat) * 10000
    
    return { x, y }
  }

  return (
    <div className={`relative bg-gray-100 rounded-lg overflow-hidden ${className}`}>
      <div 
        ref={mapRef}
        className="w-full h-full relative cursor-pointer"
        onClick={handleMapClick}
      >
        {/* Simplified map background */}
        <div className="absolute inset-0 bg-blue-50">
          {/* Grid lines to simulate map */}
          <svg className="absolute inset-0 w-full h-full">
            {/* Horizontal lines */}
            {[...Array(10)].map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                y1={`${i * 10}%`}
                x2="100%"
                y2={`${i * 10}%`}
                stroke="#dbeafe"
                strokeWidth="1"
              />
            ))}
            {/* Vertical lines */}
            {[...Array(10)].map((_, i) => (
              <line
                key={`v-${i}`}
                x1={`${i * 10}%`}
                y1="0"
                x2={`${i * 10}%`}
                y2="100%"
                stroke="#dbeafe"
                strokeWidth="1"
              />
            ))}
          </svg>
        </div>
        
        {/* Markers */}
        {markers.map(marker => {
          const position = latLngToPixel(marker.lat, marker.lng)
          
          return (
            <div
              key={marker.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{ left: `${position.x}px`, top: `${position.y}px` }}
              onClick={(e) => handleMarkerClick(marker, e)}
            >
              {marker.icon ? (
                marker.icon
              ) : (
                <div className="w-6 h-6 bg-red-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              )}
              
              {/* Marker tooltip */}
              {marker.title && (
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  {marker.title}
                </div>
              )}
            </div>
          )
        })}
        
        {/* Map controls */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          <button
            className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50"
            onClick={() => setMapZoom(prev => Math.min(prev + 1, 20))}
          >
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
          <button
            className="w-8 h-8 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50"
            onClick={() => setMapZoom(prev => Math.max(prev - 1, 1))}
          >
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
        </div>
        
        {/* Map attribution */}
        <div className="absolute bottom-2 left-2 text-xs text-gray-500 bg-white bg-opacity-80 px-2 py-1 rounded">
          Map
        </div>
      </div>
    </div>
  )
}

export default Map