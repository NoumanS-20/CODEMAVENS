import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useRoadmapStore } from '../store/roadmapStore'
import { 
  Target, 
  Trophy, 
  Flame, 
  BookOpen, 
  TrendingUp,
  CheckCircle,
  ArrowRight
} from 'lucide-react'

const DashboardPage = () => {
  const { user } = useAuthStore()
  const { roadmap } = useRoadmapStore()

  if (!user) return null

  const completedSteps = roadmap?.steps.filter(step => step.completed).length || 0
  const totalSteps = roadmap?.steps.length || 0
  const progressPercentage = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0

  const stats = [
    {
      name: 'Current Level',
      value: user.level,
      icon: Trophy,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      name: 'Total Points',
      value: user.points,
      icon: Target,
      color: 'text-primary-600',
      bgColor: 'bg-primary-100'
    },
    {
      name: 'Current Streak',
      value: `${user.streak} days`,
      icon: Flame,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      name: 'Steps Completed',
      value: `${completedSteps}/${totalSteps}`,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    }
  ]

  const recentActivity = [
    {
      type: 'completed',
      title: 'Completed "Learn Programming Fundamentals"',
      time: '2 hours ago',
      points: '+50 points'
    },
    {
      type: 'badge',
      title: 'Earned "First Step" badge',
      time: '2 hours ago',
      points: '+25 points'
    },
    {
      type: 'streak',
      title: 'Maintained 5-day learning streak',
      time: '1 day ago',
      points: '+10 points'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user.name}! 👋
        </h1>
        <p className="mt-2 text-gray-600">
          Ready to continue your journey to becoming a {user.targetRole}?
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center">
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Overview */}
      {roadmap && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Roadmap Progress */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Roadmap Progress
              </h3>
              <Link
                to="/roadmap"
                className="text-primary-600 hover:text-primary-700 font-medium text-sm inline-flex items-center"
              >
                View Full Roadmap
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Progress</span>
                <span>{Math.round(progressPercentage)}% Complete</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            <div className="space-y-3">
              {roadmap.steps.slice(0, 3).map((step) => (
                <div key={step.id} className="flex items-center space-x-3">
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                    step.completed 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-gray-100 text-gray-400'
                  }`}>
                    {step.completed ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : (
                      <div className="w-2 h-2 bg-current rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${
                      step.completed ? 'text-gray-500 line-through' : 'text-gray-900'
                    }`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {step.estimatedHours} hours
                    </p>
                  </div>
                </div>
              ))}
              {roadmap.steps.length > 3 && (
                <p className="text-sm text-gray-500 text-center pt-2">
                  +{roadmap.steps.length - 3} more steps
                </p>
              )}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Recent Activity
            </h3>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    activity.type === 'completed' ? 'bg-green-100' :
                    activity.type === 'badge' ? 'bg-yellow-100' :
                    'bg-orange-100'
                  }`}>
                    {activity.type === 'completed' && <CheckCircle className="h-4 w-4 text-green-600" />}
                    {activity.type === 'badge' && <Trophy className="h-4 w-4 text-yellow-600" />}
                    {activity.type === 'streak' && <Flame className="h-4 w-4 text-orange-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.title}
                    </p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-gray-500">{activity.time}</p>
                      <span className="text-xs font-medium text-primary-600">
                        {activity.points}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/roadmap" className="card hover:shadow-lg transition-shadow group">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-primary-100 rounded-lg group-hover:bg-primary-200 transition-colors">
              <BookOpen className="h-6 w-6 text-primary-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Continue Learning</h3>
              <p className="text-sm text-gray-600">Pick up where you left off</p>
            </div>
          </div>
        </Link>

        <Link to="/chat" className="card hover:shadow-lg transition-shadow group">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-secondary-100 rounded-lg group-hover:bg-secondary-200 transition-colors">
              <TrendingUp className="h-6 w-6 text-secondary-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Chat with Maddie</h3>
              <p className="text-sm text-gray-600">Get personalized guidance</p>
            </div>
          </div>
        </Link>

        <Link to="/leaderboard" className="card hover:shadow-lg transition-shadow group">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-yellow-100 rounded-lg group-hover:bg-yellow-200 transition-colors">
              <Trophy className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">View Leaderboard</h3>
              <p className="text-sm text-gray-600">See how you rank</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default DashboardPage