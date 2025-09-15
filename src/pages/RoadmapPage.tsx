import { useState } from 'react'
import { useRoadmapStore } from '../store/roadmapStore'
import { useAuthStore } from '../store/authStore'
import { 
  CheckCircle, 
  Clock, 
  ExternalLink, 
  Play, 
  BookOpen, 
  FileText,
  Code,
  Award
} from 'lucide-react'

const RoadmapPage = () => {
  const { roadmap, completeStep } = useRoadmapStore()
  const { updateUser, user } = useAuthStore()
  const [completingStep, setCompletingStep] = useState<string | null>(null)

  if (!roadmap) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          No roadmap found
        </h2>
        <p className="text-gray-600">
          Complete your onboarding to generate a personalized roadmap.
        </p>
      </div>
    )
  }

  const handleCompleteStep = async (stepId: string) => {
    if (!user) return
    
    setCompletingStep(stepId)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    completeStep(stepId)
    
    // Award points and potentially level up
    const pointsEarned = 50
    const newPoints = user.points + pointsEarned
    const newLevel = Math.floor(newPoints / 100) + 1
    
    updateUser({
      points: newPoints,
      level: newLevel
    })
    
    setCompletingStep(null)
  }

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video':
        return Play
      case 'course':
        return BookOpen
      case 'article':
        return FileText
      case 'project':
        return Code
      default:
        return ExternalLink
    }
  }

  const completedSteps = roadmap.steps.filter(step => step.completed).length
  const totalSteps = roadmap.steps.length
  const progressPercentage = (completedSteps / totalSteps) * 100

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {roadmap.title}
        </h1>
        <p className="text-gray-600 mb-6">
          {roadmap.description}
        </p>
        
        {/* Progress Bar */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Overall Progress</h3>
            <span className="text-sm font-medium text-gray-600">
              {completedSteps} of {totalSteps} steps completed
            </span>
          </div>
          <div className="progress-bar mb-2">
            <div 
              className="progress-fill"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>0%</span>
            <span className="font-medium">{Math.round(progressPercentage)}%</span>
            <span>100%</span>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-6">
        {roadmap.steps.map((step, index) => {
          const isCompleted = step.completed
          const isNext = !isCompleted && roadmap.steps.slice(0, index).every(s => s.completed)
          const isLocked = !isCompleted && !isNext
          
          return (
            <div
              key={step.id}
              className={`card transition-all duration-200 ${
                isCompleted ? 'bg-green-50 border-green-200' :
                isNext ? 'border-primary-200 shadow-md' :
                'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex items-start space-x-4">
                {/* Step Number/Status */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  isCompleted ? 'bg-green-500 text-white' :
                  isNext ? 'bg-primary-500 text-white' :
                  'bg-gray-300 text-gray-600'
                }`}>
                  {isCompleted ? (
                    <CheckCircle className="h-6 w-6" />
                  ) : (
                    index + 1
                  )}
                </div>

                {/* Step Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className={`text-lg font-semibold ${
                      isCompleted ? 'text-green-800' :
                      isNext ? 'text-gray-900' :
                      'text-gray-500'
                    }`}>
                      {step.title}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span>{step.estimatedHours}h</span>
                    </div>
                  </div>

                  <p className={`text-sm mb-4 ${
                    isCompleted ? 'text-green-700' :
                    isNext ? 'text-gray-600' :
                    'text-gray-500'
                  }`}>
                    {step.description}
                  </p>

                  {/* Prerequisites */}
                  {step.prerequisites.length > 0 && (
                    <div className="mb-4">
                      <p className="text-xs font-medium text-gray-500 mb-1">Prerequisites:</p>
                      <div className="flex flex-wrap gap-1">
                        {step.prerequisites.map((prereq) => {
                          const prereqStep = roadmap.steps.find(s => s.id === prereq)
                          return (
                            <span
                              key={prereq}
                              className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-600"
                            >
                              {prereqStep?.title || `Step ${prereq}`}
                            </span>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Resources */}
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Resources:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {step.resources.map((resource, resourceIndex) => {
                        const IconComponent = getResourceIcon(resource.type)
                        return (
                          <a
                            key={resourceIndex}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center space-x-2 p-2 rounded-lg border transition-colors ${
                              isLocked 
                                ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                                : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50 text-gray-700 hover:text-primary-700'
                            }`}
                            onClick={isLocked ? (e) => e.preventDefault() : undefined}
                          >
                            <IconComponent className="h-4 w-4 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate">{resource.title}</p>
                              <p className="text-xs text-gray-500">{resource.provider}</p>
                            </div>
                            {!isLocked && <ExternalLink className="h-3 w-3 flex-shrink-0" />}
                          </a>
                        )
                      })}
                    </div>
                  </div>

                  {/* Action Button */}
                  {isNext && !isCompleted && (
                    <button
                      onClick={() => handleCompleteStep(step.id)}
                      disabled={completingStep === step.id}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
                    >
                      {completingStep === step.id ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Completing...
                        </>
                      ) : (
                        <>
                          <Award className="h-4 w-4 mr-2" />
                          Mark as Complete
                        </>
                      )}
                    </button>
                  )}

                  {isCompleted && step.completedAt && (
                    <div className="flex items-center space-x-2 text-sm text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Completed on {new Date(step.completedAt).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default RoadmapPage