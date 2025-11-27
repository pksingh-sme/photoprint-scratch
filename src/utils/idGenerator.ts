// Utility function for generating unique IDs

export const generateId = (prefix: string = 'id'): string => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export const generateElementId = (type: string): string => {
  return generateId(`element-${type}`)
}

export const generatePageId = (): string => {
  return generateId('page')
}

export const generateProjectId = (): string => {
  return generateId('project')
}