import { useAuthStore } from '../store/authStore'
import { Trophy, Medal, Award, Crown, TrendingUp } from 'lucide-react'

const LeaderboardPage = () => {
  const { user } = useAuthStore()

  // Mock leaderboard data - in real app, this would come from your backend
  const leaderboardData = [
    {
      id: '1',
      name: user?.name || 'You',
      points: user?.points || 0,
      level: user?.level || 1,
      streak: user?.streak || 0,
      avatar: null,
      isCurrentUser: true
    },
    {
      id: '2',
      name: 'Sarah Chen',
      points: 1250,
      level: 13,
      streak: 15,
      avatar: null,
      isCurrentUser: false
    },
    {
      id: '3',
      name: 'Mike Johnson',
      points: 980,
      level: 10,
      streak: 8,
      avatar: null,
      isCurrentUser: false
    },
    {
      id: '4',
      name: 'Emily Rodriguez',
      points: 875,
      level: 9,
      streak: 12,
      avatar: null,
      isCurrentUser: false
    },
    {
      id: '5',
      name: 'David Kim',
      points: 720,
      level: 8,
      streak: 5,
      avatar: null,
      isCurrentUser: false
    },
    {
      id: '6',
      name: 'Lisa Wang',
      points: 650,
      level: 7,
      streak: 3,
      avatar: null,
      isCurrentUser: false
    },
    {
      id: '7',
      name: 'Alex Thompson',
      points: 580,
      level: 6,
      streak: 7,
      avatar: null,
      isCurrentUser: false
    },
    {
      id: '8',
      name: 'Maria Garcia',
      points: 520,
      level: 6,
      streak: 4,
      avatar: null,
      isCurrentUser: false
    }
  ].sort((a, b) => b.points - a.points)

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />
      default:
        return (
          <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
            <span className="text-sm font-semibold text-gray-600">{rank}</span>
          </div>
        )
    }
  }

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white'
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-500 text-white'
      case 3:
        return 'bg-gradient-to-r from-amber-400 to-amber-600 text-white'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const currentUserRank = leaderboardData.findIndex(entry => entry.isCurrentUser) + 1

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Leaderboard 🏆
        </h1>
        <p className="text-gray-600">
          See how you rank against other learners in the community
        </p>
      </div>

      {/* Current User Stats */}
      <div className="card bg-gradient-to-r from-primary-50 to-secondary-50 border-primary-200">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-sm mb-4">
            <TrendingUp className="h-8 w-8 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Your Ranking</h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-2xl font-bold text-primary-600">#{currentUserRank}</p>
              <p className="text-sm text-gray-600">Rank</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-secondary-600">{user?.points || 0}</p>
              <p className="text-sm text-gray-600">Points</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-600">{user?.streak || 0}</p>
              <p className="text-sm text-gray-600">Day Streak</p>
            </div>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Top Learners</h2>
        <div className="space-y-4">
          {leaderboardData.map((entry, index) => {
            const rank = index + 1
            return (
              <div
                key={entry.id}
                className={`flex items-center space-x-4 p-4 rounded-lg transition-colors ${
                  entry.isCurrentUser 
                    ? 'bg-primary-50 border-2 border-primary-200' 
                    : 'hover:bg-gray-50'
                }`}
              >
                {/* Rank */}
                <div className="flex-shrink-0">
                  {getRankIcon(rank)}
                </div>

                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {entry.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* User Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <p className={`font-semibold ${
                      entry.isCurrentUser ? 'text-primary-900' : 'text-gray-900'
                    }`}>
                      {entry.name}
                      {entry.isCurrentUser && (
                        <span className="ml-2 text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                          You
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>Level {entry.level}</span>
                    <span>•</span>
                    <span>{entry.streak} day streak</span>
                  </div>
                </div>

                {/* Points */}
                <div className="flex-shrink-0 text-right">
                  <p className="text-lg font-bold text-gray-900">
                    {entry.points.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500">points</p>
                </div>

                {/* Rank Badge */}
                <div className="flex-shrink-0">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getRankBadge(rank)}`}>
                    #{rank}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Achievement Badges */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Your Badges</h2>
        {user?.badges && user.badges.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {user.badges.map((badge, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Trophy className="h-6 w-6 text-yellow-600" />
                </div>
                <p className="text-sm font-medium text-gray-900">{badge}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Trophy className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No badges earned yet</p>
            <p className="text-sm text-gray-400 mt-1">
              Complete steps and maintain streaks to earn badges!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default LeaderboardPage