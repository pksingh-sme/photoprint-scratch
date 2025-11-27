import React, { useEffect } from 'react'
import { useStore } from '../store/useStore'
import { generateElementId } from '../utils/idGenerator'

interface KeyboardHandlerProps {
  children: React.ReactNode
}

const KeyboardHandler: React.FC<KeyboardHandlerProps> = ({ children }) => {
  const { undo, redo, removeElement, addElement, currentPageIndex, project, setProject } = useStore()
  const currentPage = project.pages[currentPageIndex]

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in an input field
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return
      }

      // Undo (Ctrl+Z or Cmd+Z)
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        undo()
      }

      // Redo (Ctrl+Shift+Z or Cmd+Shift+Z)
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && e.shiftKey) {
        e.preventDefault()
        redo()
      }

      // Delete selected element (Delete key)
      if (e.key === 'Delete') {
        // In a full implementation, we would know which element is selected
        // For now, we'll just demonstrate the concept
        console.log('Delete key pressed')
      }

      // Save (Ctrl+S or Cmd+S)
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        console.log('Save project')
      }

      // Add text element (T key)
      if (e.key === 't' || e.key === 'T') {
        e.preventDefault()
        const id = generateElementId('text')
        addElement({
          id,
          type: 'text',
          x: 100,
          y: 100,
          width: 200,
          height: 50,
          text: 'New Text',
          fontSize: 24,
          fontFamily: 'Arial',
          fill: '#000000',
        })
      }

      // Add rectangle (R key)
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault()
        const id = generateElementId('shape')
        addElement({
          id,
          type: 'shape',
          shape: 'rect',
          x: 100,
          y: 100,
          width: 150,
          height: 100,
          fill: '#3b82f6',
          stroke: '#1d4ed8',
          strokeWidth: 2,
        })
      }

      // Add circle (C key)
      if (e.key === 'c' || e.key === 'C') {
        e.preventDefault()
        const id = generateElementId('shape')
        addElement({
          id,
          type: 'shape',
          shape: 'circle',
          x: 150,
          y: 150,
          width: 100,
          height: 100,
          fill: '#ef4444',
          stroke: '#dc2626',
          strokeWidth: 2,
        })
      }

      // Duplicate element (Ctrl+D or Cmd+D)
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault()
        console.log('Duplicate element')
      }

      // Select all (Ctrl+A or Cmd+A)
      if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
        e.preventDefault()
        console.log('Select all elements')
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [undo, redo, addElement])

  return <>{children}</>
}

export default KeyboardHandler