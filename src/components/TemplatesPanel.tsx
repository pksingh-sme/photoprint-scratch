import React, { useState, useEffect } from 'react'
import { Template, api } from '../services/api'
import { useStore } from '../store/useStore'

const TemplatesPanel: React.FC = () => {
  const [templates, setTemplates] = useState<Template[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { setProject } = useStore()

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true)
        const response = await api.getTemplates()
        setTemplates(response.data)
      } catch (err) {
        console.error('Error fetching templates:', err)
        setError('Failed to load templates')
      } finally {
        setLoading(false)
      }
    }

    fetchTemplates()
  }, [])

  const handleApplyTemplate = (template: Template) => {
    // Apply template to current project
    if (template.data && template.data.pages) {
      setProject({
        name: `Template: ${template.name}`,
        pages: template.data.pages,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium text-gray-900">Templates</h3>
        <button 
          onClick={() => window.open('/templates', '_blank')}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          View All
        </button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {templates.map((template) => (
          <div
            key={template.id}
            className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
          >
            <img
              src={template.thumbnail || '/placeholder-template.jpg'}
              alt={template.name}
              className="w-full h-32 object-cover"
            />
            <div className="p-3">
              <h4 className="font-medium text-gray-900 truncate">{template.name}</h4>
              <button 
                onClick={() => handleApplyTemplate(template)}
                className="mt-2 w-full py-1.5 text-xs font-medium text-blue-600 bg-blue-50 rounded hover:bg-blue-100"
              >
                Apply Template
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TemplatesPanel