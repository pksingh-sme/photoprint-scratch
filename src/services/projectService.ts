import { api, ProjectData } from './api'
import { Project } from '../store/useStore'

export const projectService = {
  // Convert store project to API project format
  toApiFormat: (project: Project): ProjectData => {
    return {
      id: project.id,
      name: project.name,
      pages: project.pages,
      createdAt: project.createdAt?.toISOString(),
      updatedAt: project.updatedAt?.toISOString()
    }
  },

  // Convert API project to store project format
  fromApiFormat: (projectData: ProjectData): Project => {
    return {
      id: projectData.id,
      name: projectData.name,
      pages: projectData.pages,
      createdAt: projectData.createdAt ? new Date(projectData.createdAt) : new Date(),
      updatedAt: projectData.updatedAt ? new Date(projectData.updatedAt) : new Date()
    }
  },

  // Save project to API
  saveProject: async (project: Project): Promise<Project> => {
    try {
      const projectData = projectService.toApiFormat(project)
      
      if (projectData.id) {
        // Update existing project
        const response = await api.updateProject(projectData.id, projectData)
        return projectService.fromApiFormat(response.data)
      } else {
        // Create new project
        const response = await api.createProject(projectData)
        return projectService.fromApiFormat(response.data)
      }
    } catch (error) {
      console.error('Error saving project:', error)
      throw error
    }
  },

  // Load project from API
  loadProject: async (id: string): Promise<Project> => {
    try {
      const response = await api.getProject(id)
      return projectService.fromApiFormat(response.data)
    } catch (error) {
      console.error('Error loading project:', error)
      throw error
    }
  },

  // Get all user projects
  getProjects: async (): Promise<Project[]> => {
    try {
      const response = await api.getProjects()
      return response.data.map(projectService.fromApiFormat)
    } catch (error) {
      console.error('Error loading projects:', error)
      throw error
    }
  }
}