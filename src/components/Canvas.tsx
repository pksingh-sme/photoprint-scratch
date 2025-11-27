import React, { useState, useRef, useEffect, forwardRef, useImperativeHandle } from 'react'
import { Stage, Layer, Rect, Circle, Image as KonvaImage, Text, Transformer, Line } from 'react-konva'
import { useStore } from '../store/useStore'
import useImage from 'use-image'
import { useZoom } from '../contexts/ZoomContext'

interface CanvasElementProps {
  element: any
  isSelected: boolean
  onSelect: () => void
  onChange: (newAttrs: any) => void
}

const CanvasElement: React.FC<CanvasElementProps> = ({ element, isSelected, onSelect, onChange }) => {
  const shapeRef = useRef<any>(null)
  const trRef = useRef<any>(null)
  const [image] = useImage(element.src)

  useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      // Attach transformer to the selected shape
      trRef.current.nodes([shapeRef.current])
      trRef.current.getLayer().batchDraw()
    }
  }, [isSelected])

  const handleTransformEnd = () => {
    if (!shapeRef.current) return
    
    const node = shapeRef.current
    const scaleX = node.scaleX()
    const scaleY = node.scaleY()

    // Reset scale and update width/height
    node.scaleX(1)
    node.scaleY(1)
    
    onChange({
      ...element,
      x: node.x(),
      y: node.y(),
      width: Math.max(5, node.width() * scaleX),
      height: Math.max(5, node.height() * scaleY),
      rotation: node.rotation(),
    })
  }

  const handleClick = (e: any) => {
    e.cancelBubble = true
    onSelect()
  }

  const handleDblClick = (e: any) => {
    e.cancelBubble = true
    // For text elements, we might want to enable inline editing
    if (element.type === 'text') {
      // Implementation for inline text editing could go here
    }
  }

  switch (element.type) {
    case 'shape':
      if (element.shape === 'rect') {
        return (
          <>
            <Rect
              ref={shapeRef}
              {...element}
              onClick={handleClick}
              onTap={handleClick}
              onDblClick={handleDblClick}
              onDragEnd={(e) => {
                onChange({
                  ...element,
                  x: e.target.x(),
                  y: e.target.y(),
                })
              }}
              onTransformEnd={handleTransformEnd}
              draggable
            />
            {isSelected && (
              <Transformer
                ref={trRef}
                boundBoxFunc={(oldBox, newBox) => {
                  // Limit minimum size
                  if (newBox.width < 5 || newBox.height < 5) {
                    return oldBox
                  }
                  return newBox
                }}
              />
            )}
          </>
        )
      } else if (element.shape === 'circle') {
        return (
          <>
            <Circle
              ref={shapeRef}
              {...element}
              onClick={handleClick}
              onTap={handleClick}
              onDblClick={handleDblClick}
              onDragEnd={(e) => {
                onChange({
                  ...element,
                  x: e.target.x(),
                  y: e.target.y(),
                })
              }}
              onTransformEnd={handleTransformEnd}
              draggable
            />
            {isSelected && (
              <Transformer
                ref={trRef}
                boundBoxFunc={(oldBox, newBox) => {
                  // Limit minimum size
                  if (newBox.width < 5 || newBox.height < 5) {
                    return oldBox
                  }
                  return newBox
                }}
              />
            )}
          </>
        )
      }
      return null
    case 'image':
      return (
        <>
          <KonvaImage
            ref={shapeRef}
            image={image}
            {...element}
            onClick={handleClick}
            onTap={handleClick}
            onDblClick={handleDblClick}
            onDragEnd={(e) => {
              onChange({
                ...element,
                x: e.target.x(),
                y: e.target.y(),
              })
            }}
            onTransformEnd={handleTransformEnd}
            draggable
          />
          {isSelected && (
            <Transformer
              ref={trRef}
              boundBoxFunc={(oldBox, newBox) => {
                // Limit minimum size
                if (newBox.width < 5 || newBox.height < 5) {
                  return oldBox
                }
                return newBox
              }}
            />
          )}
        </>
      )
    case 'text':
      return (
        <>
          <Text
            ref={shapeRef}
            {...element}
            onClick={handleClick}
            onTap={handleClick}
            onDblClick={handleDblClick}
            onDragEnd={(e) => {
              onChange({
                ...element,
                x: e.target.x(),
                y: e.target.y(),
              })
            }}
            onTransformEnd={handleTransformEnd}
            draggable
          />
          {isSelected && (
            <Transformer
              ref={trRef}
              enabledAnchors={['middle-left', 'middle-right']}
              boundBoxFunc={(oldBox, newBox) => {
                // Limit minimum size
                if (newBox.width < 5 || newBox.height < 5) {
                  return oldBox
                }
                return newBox
              }}
            />
          )}
        </>
      )
    default:
      return null
  }
}

interface CanvasProps {
  // Add any props if needed
}

const Canvas = forwardRef(({ }: CanvasProps, ref) => {
  const { project, currentPageIndex, addElement, updateElement, removeElement } = useStore()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const stageRef = useRef<any>(null)
  const isDrawing = useRef(false)
  const { zoomLevel } = useZoom()

  const currentPage = project.pages[currentPageIndex]

  const handleStageClick = (e: any) => {
    // If clicked on empty area, deselect
    if (e.target === e.target.getStage()) {
      setSelectedId(null)
    }
  }

  const handleStageMouseDown = () => {
    isDrawing.current = true
  }

  const handleStageMouseUp = () => {
    isDrawing.current = false
  }

  const handleDrop = (e: any) => {
    e.preventDefault()
    const stage = stageRef.current
    if (!stage) return

    const point = stage.getPointerPosition()
    if (!point) return

    const imageUrl = e.dataTransfer.getData('text/plain')
    if (!imageUrl) return

    const id = `image-${Date.now()}`
    addElement({
      id,
      type: 'image',
      src: imageUrl,
      x: point.x - 50,
      y: point.y - 50,
      width: 100,
      height: 100,
    })
  }

  const handleDragOver = (e: any) => {
    e.preventDefault()
  }

  // Calculate scale based on zoom level
  const scale = zoomLevel / 100
  const stageWidth = 800 * scale
  const stageHeight = 600 * scale

  return (
    <div 
      className="flex-1 bg-gray-100 overflow-hidden"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <Stage
        ref={stageRef}
        width={stageWidth}
        height={stageHeight}
        scaleX={scale}
        scaleY={scale}
        onMouseDown={handleStageMouseDown}
        onMouseUp={handleStageMouseUp}
        onClick={handleStageClick}
      >
        <Layer>
          {/* Background */}
          <Rect
            x={0}
            y={0}
            width={800}
            height={600}
            fill="#ffffff"
          />
          
          {/* Grid */}
          {Array.from({ length: Math.floor(800 / 20) }).map((_, i) => (
            <Rect
              key={`v-${i}`}
              x={i * 20}
              y={0}
              width={1}
              height={600}
              fill="#f0f0f0"
            />
          ))}
          {Array.from({ length: Math.floor(600 / 20) }).map((_, i) => (
            <Rect
              key={`h-${i}`}
              x={0}
              y={i * 20}
              width={800}
              height={1}
              fill="#f0f0f0"
            />
          ))}
          
          {/* Elements */}
          {currentPage.elements.map((element) => (
            <CanvasElement
              key={element.id}
              element={element}
              isSelected={element.id === selectedId}
              onSelect={() => setSelectedId(element.id)}
              onChange={(newAttrs) => updateElement(element.id, newAttrs)}
            />
          ))}
        </Layer>
      </Stage>
    </div>
  )
})

export default Canvas