import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Resource {
  title: string
  url: string
  provider: string
  type: 'video' | 'course' | 'article' | 'project' | 'book'
}

export interface RoadmapStep {
  id: string
  title: string
  description: string
  estimatedHours: number
  resources: Resource[]
  prerequisites: string[]
  completed: boolean
  completedAt?: Date
}

export interface Roadmap {
  id: string
  title: string
  description: string
  steps: RoadmapStep[]
  createdAt: Date
  updatedAt: Date
}

interface RoadmapState {
  roadmap: Roadmap | null
  generateRoadmap: (role: string, profile: any) => Promise<void>
  updateRoadmap: (updates: Partial<Roadmap>) => void
  completeStep: (stepId: string) => void
  modifyRoadmap: (userRequest: string) => Promise<void>
}

export const useRoadmapStore = create<RoadmapState>()(
  persist(
    (set, get) => ({
      roadmap: null,
      
      generateRoadmap: async (role: string, _profile: any) => {
        // Mock roadmap generation - in real app, this would call Maddie AI
        const mockRoadmap: Roadmap = {
          id: '1',
          title: `${role} Career Roadmap`,
          description: `Your personalized path to becoming a ${role}`,
          createdAt: new Date(),
          updatedAt: new Date(),
          steps: [
            {
              id: '1',
              title: 'Learn Programming Fundamentals',
              description: 'Master the basics of programming concepts and syntax',
              estimatedHours: 40,
              resources: [
                {
                  title: 'JavaScript Basics Course',
                  url: 'https://example.com/js-basics',
                  provider: 'FreeCodeCamp',
                  type: 'course'
                },
                {
                  title: 'Programming Fundamentals',
                  url: 'https://example.com/programming-fundamentals',
                  provider: 'YouTube',
                  type: 'video'
                }
              ],
              prerequisites: [],
              completed: false
            },
            {
              id: '2',
              title: 'Build Your First Project',
              description: 'Apply your knowledge by creating a simple web application',
              estimatedHours: 20,
              resources: [
                {
                  title: 'Todo App Tutorial',
                  url: 'https://example.com/todo-app',
                  provider: 'Dev.to',
                  type: 'article'
                }
              ],
              prerequisites: ['1'],
              completed: false
            },
            {
              id: '3',
              title: 'Learn React Framework',
              description: 'Master React for building modern user interfaces',
              estimatedHours: 60,
              resources: [
                {
                  title: 'React Official Tutorial',
                  url: 'https://react.dev/tutorial',
                  provider: 'React',
                  type: 'course'
                }
              ],
              prerequisites: ['1'],
              completed: false
            }
          ]
        }
        set({ roadmap: mockRoadmap })
      },
      
      updateRoadmap: (updates: Partial<Roadmap>) => {
        const currentRoadmap = get().roadmap
        if (currentRoadmap) {
          set({ roadmap: { ...currentRoadmap, ...updates, updatedAt: new Date() } })
        }
      },
      
      completeStep: (stepId: string) => {
        const currentRoadmap = get().roadmap
        if (currentRoadmap) {
          const updatedSteps = currentRoadmap.steps.map(step =>
            step.id === stepId
              ? { ...step, completed: true, completedAt: new Date() }
              : step
          )
          set({
            roadmap: {
              ...currentRoadmap,
              steps: updatedSteps,
              updatedAt: new Date()
            }
          })
        }
      },
      
      modifyRoadmap: async (userRequest: string) => {
        // Mock roadmap modification - in real app, this would call Maddie AI
        console.log('Modifying roadmap based on request:', userRequest)
        // For now, just update the timestamp
        const currentRoadmap = get().roadmap
        if (currentRoadmap) {
          set({ roadmap: { ...currentRoadmap, updatedAt: new Date() } })
        }
      }
    }),
    {
      name: 'roadmap-storage',
    }
  )
)