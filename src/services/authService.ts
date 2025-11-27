// Authentication service for handling user login/logout

interface User {
  id: string
  email: string
  name: string
}

class AuthService {
  private currentUser: User | null = null

  // Simulate user login
  async login(email: string, password: string): Promise<User> {
    // In a real implementation, this would make an API call
    console.log('Logging in with:', { email, password })
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock user data
    this.currentUser = {
      id: 'user-123',
      email,
      name: 'John Doe'
    }
    
    // Save to localStorage for persistence
    localStorage.setItem('currentUser', JSON.stringify(this.currentUser))
    
    return this.currentUser
  }

  // Simulate user logout
  logout(): void {
    this.currentUser = null
    localStorage.removeItem('currentUser')
    localStorage.removeItem('authToken')
  }

  // Get current user
  getCurrentUser(): User | null {
    if (this.currentUser) {
      return this.currentUser
    }
    
    // Try to load from localStorage
    const storedUser = localStorage.getItem('currentUser')
    if (storedUser) {
      this.currentUser = JSON.parse(storedUser)
      return this.currentUser
    }
    
    return null
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.getCurrentUser()
  }

  // Get auth token (if using JWT or similar)
  getAuthToken(): string | null {
    return localStorage.getItem('authToken')
  }

  // Set auth token
  setAuthToken(token: string): void {
    localStorage.setItem('authToken', token)
  }
}

export default new AuthService()