import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { generateElementId, generatePageId } from '../utils/idGenerator'

export interface Element {
  id: string
  type: 'image' | 'text' | 'shape'
  x: number
  y: number
  width: number
  height: number
  rotation?: number
  [key: string]: any // For additional properties like text content, font, color, etc.
}

export interface Page {
  id: string
  elements: Element[]
  background?: string
}

export interface Project {
  id?: string
  name: string
  pages: Page[]
  createdAt?: Date
  updatedAt?: Date
}

interface StoreState {
  // Current project
  project: Project
  currentPageIndex: number
  
  // Actions
  setCurrentPageIndex: (index: number) => void
  addPage: () => void
  removePage: (pageIndex: number) => void
  updatePage: (pageIndex: number, page: Page) => void
  
  // Elements
  addElement: (element: Element) => void
  updateElement: (elementId: string, updates: Partial<Element>) => void
  removeElement: (elementId: string) => void
  
  // Project
  setProject: (project: Project) => void
  updateProjectName: (name: string) => void
  
  // Undo/Redo
  undoStack: Project[]
  redoStack: Project[]
  pushToUndoStack: () => void
  undo: () => void
  redo: () => void
}

const defaultProject: Project = {
  name: 'Untitled Project',
  pages: [
    {
      id: 'page-1',
      elements: [],
    }
  ],
  createdAt: new Date(),
  updatedAt: new Date(),
}

export const useStore = create<StoreState>()(
  devtools((set, get) => ({
    project: defaultProject,
    currentPageIndex: 0,
    undoStack: [],
    redoStack: [],
    
    setCurrentPageIndex: (index) => set({ currentPageIndex: index }),
    
    addPage: () => set((state) => {
      const newPage: Page = {
        id: generatePageId(),
        elements: [],
      }
      
      return {
        project: {
          ...state.project,
          pages: [...state.project.pages, newPage],
        }
      }
    }),
    
    removePage: (pageIndex) => set((state) => {
      if (state.project.pages.length <= 1) return state
      
      const newPages = [...state.project.pages]
      newPages.splice(pageIndex, 1)
      
      return {
        project: {
          ...state.project,
          pages: newPages,
        },
        currentPageIndex: Math.min(state.currentPageIndex, newPages.length - 1)
      }
    }),
    
    updatePage: (pageIndex, page) => set((state) => {
      const newPages = [...state.project.pages]
      newPages[pageIndex] = page
      
      return {
        project: {
          ...state.project,
          pages: newPages,
        }
      }
    }),
    
    addElement: (element) => set((state) => {
      const currentPage = state.project.pages[state.currentPageIndex]
      const updatedPage: Page = {
        ...currentPage,
        elements: [...currentPage.elements, element],
      }
      
      const newPages = [...state.project.pages]
      newPages[state.currentPageIndex] = updatedPage
      
      return {
        project: {
          ...state.project,
          pages: newPages,
        }
      }
    }),
    
    updateElement: (elementId, updates) => set((state) => {
      const currentPage = state.project.pages[state.currentPageIndex]
      const elementIndex = currentPage.elements.findIndex(el => el.id === elementId)
      
      if (elementIndex === -1) return state
      
      const updatedElements = [...currentPage.elements]
      updatedElements[elementIndex] = { ...updatedElements[elementIndex], ...updates }
      
      const updatedPage: Page = {
        ...currentPage,
        elements: updatedElements,
      }
      
      const newPages = [...state.project.pages]
      newPages[state.currentPageIndex] = updatedPage
      
      return {
        project: {
          ...state.project,
          pages: newPages,
        }
      }
    }),
    
    removeElement: (elementId) => set((state) => {
      const currentPage = state.project.pages[state.currentPageIndex]
      const updatedElements = currentPage.elements.filter(el => el.id !== elementId)
      
      const updatedPage: Page = {
        ...currentPage,
        elements: updatedElements,
      }
      
      const newPages = [...state.project.pages]
      newPages[state.currentPageIndex] = updatedPage
      
      return {
        project: {
          ...state.project,
          pages: newPages,
        }
      }
    }),
    
    setProject: (project) => set({ project }),
    
    updateProjectName: (name) => set((state) => ({
      project: {
        ...state.project,
        name,
      }
    })),
    
    pushToUndoStack: () => set((state) => ({
      undoStack: [...state.undoStack, state.project],
      redoStack: [],
    })),
    
    undo: () => set((state) => {
      if (state.undoStack.length === 0) return state
      
      const previousProject = state.undoStack[state.undoStack.length - 1]
      const newUndoStack = state.undoStack.slice(0, -1)
      
      return {
        project: previousProject,
        undoStack: newUndoStack,
        redoStack: [...state.redoStack, state.project],
      }
    }),
    
    redo: () => set((state) => {
      if (state.redoStack.length === 0) return state
      
      const nextProject = state.redoStack[state.redoStack.length - 1]
      const newRedoStack = state.redoStack.slice(0, -1)
      
      return {
        project: nextProject,
        undoStack: [...state.undoStack, state.project],
        redoStack: newRedoStack,
      }
    }),
  }))
)