import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  email: string
  name: string
  industry?: string
  targetRole?: string
  weeklyHours?: number
  expertise?: 'Beginner' | 'Intermediate' | 'Advanced'
  preferredLearning?: 'videos' | 'courses' | 'projects'
  skills?: string[]
  level: number
  points: number
  streak: number
  badges: string[]
  onboardingComplete: boolean
}

interface AuthState {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  updateUser: (updates: Partial<User>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      
      login: async (email: string, _password: string) => {
        // Mock login - in real app, this would call your backend
        const mockUser: User = {
          id: '1',
          email,
          name: 'John Doe',
          level: 1,
          points: 0,
          streak: 0,
          badges: [],
          onboardingComplete: false
        }
        set({ user: mockUser })
      },
      
      register: async (email: string, _password: string, name: string) => {
        // Mock registration - in real app, this would call your backend
        const mockUser: User = {
          id: '1',
          email,
          name,
          level: 1,
          points: 0,
          streak: 0,
          badges: [],
          onboardingComplete: false
        }
        set({ user: mockUser })
      },
      
      logout: () => {
        set({ user: null })
      },
      
      updateUser: (updates: Partial<User>) => {
        const currentUser = get().user
        if (currentUser) {
          set({ user: { ...currentUser, ...updates } })
        }
      }
    }),
    {
      name: 'auth-storage',
    }
  )
)