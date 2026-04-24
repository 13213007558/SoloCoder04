import { useState, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Tag,
  Phone,
  Mail,
  Building,
  ArrowLeft,
  AlertCircle,
  ChevronRight,
  User,
} from 'lucide-react'
import { eventService, registrationService } from '../data'
import RegistrationForm from '../components/RegistrationForm'
import RegistrationSuccess from '../components/RegistrationSuccess'
import type { Event, Registration } from '../types'

const EventDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  
  const [showRegistrationForm, setShowRegistrationForm] = useState(false)
  const [successfulRegistration, setSuccessfulRegistration] = useState<Registration | null>(null)

  const event: Event | undefined = useMemo(() => {
    if (!id) return undefined
    return eventService.getEventById(id)
  }, [id])

  const remainingCapacity = event ? event.capacity - event.registeredCount : 0
  const isFull = remainingCapacity <= 0
  const registrationPercentage = event ? (event.registeredCount / event.capacity) * 100 : 0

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

  const handleRegistrationSuccess = (registrationId: string) => {
    const registration = registrationService.getRegistrationById(registrationId)
    if (registration) {
      setSuccessfulRegistration(registration)
      setShowRegistrationForm(false)
    }
  }

  const handleBack = () => {
    if (successfulRegistration) {
      navigate('/my-registrations')
    } else if (showRegistrationForm) {
      setShowRegistrationForm(false)
    } else {
      navigate('/')
    }
  }

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-16">
          <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            活动不存在
          </h3>
          <p className="text-gray-500 mb-4">
            您访问的活动不存在或已被删除
          </p>
          <Link to="/" className="btn-primary inline-flex items-center">
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回活动列表
          </Link>
        </div>
      </div>
    )
  }

  if (successfulRegistration) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={handleBack}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          查看我的报名
        </button>
        <RegistrationSuccess registration={successfulRegistration} />
      </div>
    )
  }

  if (showRegistrationForm) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={handleBack}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          返回活动详情
        </button>

        <div className="mb-6">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <span>活动详情</span>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-primary-600 font-medium">填写报名信息</span>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-400">确认报名</span>
          </div>
        </div>

        <div className="card p-4 mb-6 bg-gray-50">
          <div className="flex items-start gap-4">
            <img
              src={event.image}
              alt={event.title}
              className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 mb-1">{event.title}</h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p className="flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  {formatDate(event.date)} {event.time}
                </p>
                <p className="flex items-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  {event.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        <RegistrationForm
          event={event}
          onSuccess={handleRegistrationSuccess}
          onCancel={handleBack}
        />
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={handleBack}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        返回活动列表
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="relative rounded-2xl overflow-hidden aspect-video">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(event.category)}`}>
                <Tag className="w-4 h-4 mr-1" />
                {event.category}
              </span>
            </div>
          </div>

          <div className="card p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              {event.title}
            </h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="flex items-center text-gray-600">
                <Calendar className="w-5 h-5 mr-2 text-primary-600" />
                <div>
                  <p className="text-xs text-gray-400">日期</p>
                  <p className="text-sm font-medium">{event.date}</p>
                </div>
              </div>
              <div className="flex items-center text-gray-600">
                <Clock className="w-5 h-5 mr-2 text-primary-600" />
                <div>
                  <p className="text-xs text-gray-400">时间</p>
                  <p className="text-sm font-medium">{event.time}</p>
                </div>
              </div>
              <div className="flex items-center text-gray-600">
                <MapPin className="w-5 h-5 mr-2 text-primary-600" />
                <div>
                  <p className="text-xs text-gray-400">地点</p>
                  <p className="text-sm font-medium truncate">{event.location}</p>
                </div>
              </div>
              <div className="flex items-center text-gray-600">
                <Users className="w-5 h-5 mr-2 text-primary-600" />
                <div>
                  <p className="text-xs text-gray-400">名额</p>
                  <p className="text-sm font-medium">{event.registeredCount}/{event.capacity}</p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                活动介绍
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {event.description}
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                详细信息
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {event.details}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6 sticky top-24">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">报名进度</span>
                <span className="text-sm font-medium">
                  {event.registeredCount}/{event.capacity}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-300 ${
                    isFull ? 'bg-red-500' : registrationPercentage > 80 ? 'bg-orange-500' : 'bg-primary-500'
                  }`}
                  style={{ width: `${Math.min(registrationPercentage, 100)}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {isFull ? '活动已满员' : `还剩 ${remainingCapacity} 个名额`}
              </p>
            </div>

            <div className="mb-6 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">活动费用</span>
                {event.price === 0 ? (
                  <span className="text-lg font-semibold text-green-600">免费</span>
                ) : (
                  <span className="text-lg font-semibold text-primary-600">
                    ¥{event.price} / 人
                  </span>
                )}
              </div>
            </div>

            <div className="mb-6 pt-4 border-t border-gray-100">
              <h3 className="text-sm font-medium text-gray-900 mb-3">
                主办方信息
              </h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p className="flex items-center">
                  <Building className="w-4 h-4 mr-2 text-gray-400" />
                  {event.organizer}
                </p>
                <p className="flex items-center">
                  <Phone className="w-4 h-4 mr-2 text-gray-400" />
                  {event.contactPhone}
                </p>
                <p className="flex items-center">
                  <Mail className="w-4 h-4 mr-2 text-gray-400" />
                  {event.contactEmail}
                </p>
              </div>
            </div>

            <div className="mb-6 pt-4 border-t border-gray-100">
              <h3 className="text-sm font-medium text-gray-900 mb-2">
                报名截止时间
              </h3>
              <p className="text-sm text-gray-600">
                {formatDate(event.deadline)} 23:59
              </p>
            </div>

            <div className="pt-4 border-t border-gray-100 space-y-3">
              {isFull ? (
                <button
                  disabled
                  className="w-full py-3 px-4 bg-gray-300 text-gray-500 font-medium rounded-lg cursor-not-allowed"
                >
                  活动已满员
                </button>
              ) : (
                <button
                  onClick={() => setShowRegistrationForm(true)}
                  className="w-full btn-primary py-3 text-lg"
                >
                  立即报名
                </button>
              )}

              <Link
                to="/my-registrations"
                className="w-full btn-secondary py-3 flex items-center justify-center"
              >
                <User className="w-4 h-4 mr-2" />
                查看我的报名
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventDetail
