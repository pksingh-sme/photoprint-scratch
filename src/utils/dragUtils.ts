// Utility functions for drag and drop operations

export interface DragData {
  type: 'element' | 'template' | 'image'
  payload: any
}

export const setDragData = (event: React.DragEvent, data: DragData) => {
  event.dataTransfer.setData('application/json', JSON.stringify(data))
}

export const getDragData = (event: React.DragEvent): DragData | null => {
  try {
    const data = event.dataTransfer.getData('application/json')
    return data ? JSON.parse(data) : null
  } catch (error) {
    console.error('Error parsing drag data:', error)
    return null
  }
}

export const isDragEventFromOutside = (event: React.DragEvent) => {
  return !event.dataTransfer.types.includes('application/json')
}