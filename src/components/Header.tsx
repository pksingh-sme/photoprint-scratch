import React, { useState } from 'react'
import { useStore } from '../store/useStore'
import PreviewModal from './PreviewModal'
import HelpModal from './HelpModal'
import UserProfile from './UserProfile'
import { useTheme } from '../contexts/ThemeContext'
import { projectService } from '../services/projectService'

const Header: React.FC = () => {
  const { project, updateProjectName, setProject } = useStore()
  const { theme, toggleTheme } = useTheme()
  const [isEditingName, setIsEditingName] = useState(false)
  const [tempName, setTempName] = useState(project.name)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [isHelpOpen, setIsHelpOpen] = useState(false)

  const handleSaveName = () => {
    if (tempName.trim()) {
      updateProjectName(tempName.trim())
    }
    setIsEditingName(false)
  }

  const handleSaveProject = async () => {
    try {
      const savedProject = await projectService.saveProject(project)
      // Update project with ID from response
      setProject(savedProject)
      alert('Project saved successfully!')
    } catch (error) {
      console.error('Error saving project:', error)
      alert('Failed to save project')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveName()
    } else if (e.key === 'Escape') {
      setTempName(project.name)
      setIsEditingName(false)
    }
  }

  return (
    <header className="bg-white shadow-sm z-10">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-semibold text-gray-800">Photo PrintQ Editor</h1>
          {isEditingName ? (
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              onBlur={handleSaveName}
              onKeyDown={handleKeyDown}
              autoFocus
              className="text-lg font-medium border-b-2 border-blue-500 focus:outline-none"
            />
          ) : (
            <h2 
              className="text-lg font-medium text-gray-700 cursor-pointer hover:text-blue-600"
              onClick={() => setIsEditingName(true)}
            >
              {project.name}
            </h2>
          )}
        </div>
        <div className="flex items-center space-x-4">
          <UserProfile />
        </div>
        
        <div className="flex items-center space-x-3">
          <button 
            onClick={handleSaveProject}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Save
          </button>
          <button 
            onClick={() => setIsPreviewOpen(true)}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Preview
          </button>
          <button 
            onClick={toggleTheme}
            className="p-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            title="Toggle theme"
          >
            {theme === 'light' ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            )}
          </button>
          <button 
            onClick={() => setIsHelpOpen(true)}
            className="p-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            title="Help"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </div>
        <PreviewModal isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} />
        <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
      </div>
    </header>
  )
}

export default Header