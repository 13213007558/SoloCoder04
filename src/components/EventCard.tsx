import { Link } from 'react-router-dom'
import { Calendar, MapPin, Users, Clock, Tag } from 'lucide-react'
import type { Event } from '../types'

interface EventCardProps {
  event: Event
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const remainingCapacity = event.capacity - event.registeredCount
  const isFull = remainingCapacity <= 0
  const registrationPercentage = (event.registeredCount / event.capacity) * 100

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    })
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      科技: 'bg-blue-100 text-blue-800',
      商业: 'bg-green-100 text-green-800',
      健康: 'bg-purple-100 text-purple-800',
      艺术: 'bg-pink-100 text-pink-800',
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  return (
    <Link to={`/event/${event.id}`} className="card hover:shadow-md transition-shadow duration-300 overflow-hidden group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(event.category)}`}>
            <Tag className="w-3 h-3 mr-1" />
            {event.category}
          </span>
        </div>
        {isFull && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
              已满员
            </span>
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {event.title}
        </h3>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {event.description}
        </p>

        <div className="space-y-2">
          <div className="flex items-center text-sm text-gray-500">
            <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
            <span>{formatDate(event.date)}</span>
          </div>

          <div className="flex items-center text-sm text-gray-500">
            <Clock className="w-4 h-4 mr-2 flex-shrink-0" />
            <span>{event.time}</span>
          </div>

          <div className="flex items-center text-sm text-gray-500">
            <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="text-gray-600">报名进度</span>
            <span className="text-gray-900 font-medium">
              {event.registeredCount}/{event.capacity}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                isFull ? 'bg-red-500' : registrationPercentage > 80 ? 'bg-orange-500' : 'bg-primary-500'
              }`}
              style={{ width: `${Math.min(registrationPercentage, 100)}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {isFull ? '活动已满员' : `还剩 ${remainingCapacity} 个名额`}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div>
            {event.price === 0 ? (
              <span className="text-green-600 font-semibold">免费</span>
            ) : (
              <span className="text-primary-600 font-semibold">¥{event.price}</span>
            )}
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <Users className="w-4 h-4 mr-1" />
            <span>{event.registeredCount} 人已报名</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default EventCard
