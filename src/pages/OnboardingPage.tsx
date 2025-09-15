import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuthStore } from '../store/authStore'
import { useRoadmapStore } from '../store/roadmapStore'
import { ChevronRight, ChevronLeft } from 'lucide-react'

interface OnboardingForm {
  industry: string
  targetRole: string
  expertise: 'Beginner' | 'Intermediate' | 'Advanced'
  weeklyHours: number
  preferredLearning: 'videos' | 'courses' | 'projects'
  skills: string[]
}

const OnboardingPage = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const { updateUser } = useAuthStore()
  const { generateRoadmap } = useRoadmapStore()
  const navigate = useNavigate()
  
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<OnboardingForm>({
    defaultValues: {
      skills: []
    }
  })

  const watchedValues = watch()

  const industries = ['Technology', 'Education']
  const techRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Data Scientist',
    'DevOps Engineer',
    'Mobile Developer',
    'UI/UX Designer'
  ]
  const educationRoles = [
    'Teacher',
    'Curriculum Designer',
    'Educational Technology Specialist',
    'School Administrator',
    'Online Course Creator'
  ]

  const availableSkills = [
    'JavaScript', 'Python', 'React', 'Node.js', 'HTML/CSS',
    'SQL', 'Git', 'AWS', 'Docker', 'TypeScript',
    'Teaching', 'Curriculum Development', 'Educational Psychology',
    'Classroom Management', 'Assessment Design'
  ]

  const getRolesForIndustry = (industry: string) => {
    return industry === 'Technology' ? techRoles : educationRoles
  }

  const toggleSkill = (skill: string) => {
    const currentSkills = watchedValues.skills || []
    const newSkills = currentSkills.includes(skill)
      ? currentSkills.filter(s => s !== skill)
      : [...currentSkills, skill]
    setValue('skills', newSkills)
  }

  const onSubmit = async (data: OnboardingForm) => {
    setIsLoading(true)
    try {
      // Update user profile
      updateUser({
        ...data,
        onboardingComplete: true
      })

      // Generate roadmap
      await generateRoadmap(data.targetRole, {
        expertise: data.expertise,
        weeklyHours: data.weeklyHours,
        preferredLearning: data.preferredLearning,
        skills: data.skills
      })

      navigate('/dashboard')
    } catch (error) {
      console.error('Onboarding failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Step {currentStep} of 4
            </span>
            <span className="text-sm font-medium text-gray-600">
              {Math.round((currentStep / 4) * 100)}% Complete
            </span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Step 1: Industry & Role */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    What's your career goal?
                  </h2>
                  <p className="text-gray-600">
                    Tell us about your target industry and role
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Industry
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {industries.map((industry) => (
                      <label key={industry} className="relative">
                        <input
                          {...register('industry', { required: 'Please select an industry' })}
                          type="radio"
                          value={industry}
                          className="sr-only peer"
                        />
                        <div className="p-4 border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-primary-500 peer-checked:bg-primary-50 hover:border-gray-300 transition-colors">
                          <span className="font-medium text-gray-900">{industry}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                  {errors.industry && (
                    <p className="mt-1 text-sm text-red-600">{errors.industry.message}</p>
                  )}
                </div>

                {watchedValues.industry && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Target Role
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {getRolesForIndustry(watchedValues.industry).map((role) => (
                        <label key={role} className="relative">
                          <input
                            {...register('targetRole', { required: 'Please select a target role' })}
                            type="radio"
                            value={role}
                            className="sr-only peer"
                          />
                          <div className="p-3 border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-primary-500 peer-checked:bg-primary-50 hover:border-gray-300 transition-colors">
                            <span className="text-gray-900">{role}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                    {errors.targetRole && (
                      <p className="mt-1 text-sm text-red-600">{errors.targetRole.message}</p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Expertise & Time */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    About your experience
                  </h2>
                  <p className="text-gray-600">
                    Help us understand your current level and availability
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Current Expertise Level
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['Beginner', 'Intermediate', 'Advanced'] as const).map((level) => (
                      <label key={level} className="relative">
                        <input
                          {...register('expertise', { required: 'Please select your expertise level' })}
                          type="radio"
                          value={level}
                          className="sr-only peer"
                        />
                        <div className="p-4 border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-primary-500 peer-checked:bg-primary-50 hover:border-gray-300 transition-colors text-center">
                          <span className="font-medium text-gray-900">{level}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                  {errors.expertise && (
                    <p className="mt-1 text-sm text-red-600">{errors.expertise.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Weekly Study Hours
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {[5, 10, 15, 20].map((hours) => (
                      <label key={hours} className="relative">
                        <input
                          {...register('weeklyHours', { required: 'Please select weekly hours' })}
                          type="radio"
                          value={hours}
                          className="sr-only peer"
                        />
                        <div className="p-4 border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-primary-500 peer-checked:bg-primary-50 hover:border-gray-300 transition-colors text-center">
                          <span className="font-medium text-gray-900">{hours}h</span>
                        </div>
                      </label>
                    ))}
                  </div>
                  {errors.weeklyHours && (
                    <p className="mt-1 text-sm text-red-600">{errors.weeklyHours.message}</p>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Learning Preferences */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    How do you prefer to learn?
                  </h2>
                  <p className="text-gray-600">
                    Choose your preferred learning style
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Preferred Learning Method
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'videos', label: 'Videos' },
                      { value: 'courses', label: 'Courses' },
                      { value: 'projects', label: 'Projects' }
                    ].map((method) => (
                      <label key={method.value} className="relative">
                        <input
                          {...register('preferredLearning', { required: 'Please select a learning method' })}
                          type="radio"
                          value={method.value}
                          className="sr-only peer"
                        />
                        <div className="p-4 border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-primary-500 peer-checked:bg-primary-50 hover:border-gray-300 transition-colors text-center">
                          <span className="font-medium text-gray-900">{method.label}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                  {errors.preferredLearning && (
                    <p className="mt-1 text-sm text-red-600">{errors.preferredLearning.message}</p>
                  )}
                </div>
              </div>
            )}

            {/* Step 4: Skills */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    What skills do you already have?
                  </h2>
                  <p className="text-gray-600">
                    Select all that apply (optional)
                  </p>
                </div>

                <div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {availableSkills.map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSkill(skill)}
                        className={`p-3 border-2 rounded-lg transition-colors text-sm ${
                          (watchedValues.skills || []).includes(skill)
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-200 hover:border-gray-300 text-gray-700'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </button>

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={
                    (currentStep === 1 && (!watchedValues.industry || !watchedValues.targetRole)) ||
                    (currentStep === 2 && (!watchedValues.expertise || !watchedValues.weeklyHours)) ||
                    (currentStep === 3 && !watchedValues.preferredLearning)
                  }
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Creating your roadmap...' : 'Complete Setup'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default OnboardingPage