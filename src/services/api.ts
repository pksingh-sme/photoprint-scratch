import axios from 'axios'

// Configure axios instance
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: 30000,
})

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('authToken')
      // Comment out the redirect for development
      // window.location.href = '/login'
      console.log('Unauthorized access - would redirect to login in production')
    }
    return Promise.reject(error)
  }
)

export interface Template {
  id: string
  name: string
  thumbnail: string
  data: any // JSON layout data
}

export interface ProjectData {
  id?: string
  name: string
  pages: any[]
  userId?: string
  createdAt?: string
  updatedAt?: string
}

export interface UploadResponse {
  url: string
  key: string
}

// API functions
export const api = {
  // Projects
  getProjects: () => apiClient.get<ProjectData[]>('/projects'),
  getProject: (id: string) => apiClient.get<ProjectData>(`/projects/${id}`),
  createProject: (project: Omit<ProjectData, 'id'>) => apiClient.post<ProjectData>('/projects', project),
  updateProject: (id: string, project: Partial<ProjectData>) => apiClient.put<ProjectData>(`/projects/${id}`, project),
  deleteProject: (id: string) => apiClient.delete(`/projects/${id}`),
  
  // Templates
  getTemplates: () => apiClient.get<Template[]>('/templates'),
  getTemplate: (id: string) => apiClient.get<Template>(`/templates/${id}`),
  
  // Photos
  uploadPhoto: (formData: FormData) => apiClient.post<UploadResponse>('/photos/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
}

export default apiClient