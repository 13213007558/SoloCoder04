import { Link } from 'react-router-dom'
import { CheckCircle, Calendar, MapPin, Clock, Ticket, ArrowRight, Home } from 'lucide-react'
import type { Registration } from '../types'

interface RegistrationSuccessProps {
  registration: Registration
}

const RegistrationSuccess: React.FC<RegistrationSuccessProps> = ({ registration }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    })
  }

  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString)
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getStatusBadge = (status: Registration['status']) => {
    const styles: Record<Registration['status'], { bg: string; text: string; label: string }> = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: '待确认' },
      confirmed: { bg: 'bg-green-100', text: 'text-green-800', label: '已确认' },
      cancelled: { bg: 'bg-red-100', text: 'text-red-800', label: '已取消' },
    }
    const style = styles[status]
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${style.bg} ${style.text}`}>
        {style.label}
      </span>
    )
  }

  return (
    <div className="card p-8">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          报名成功！
        </h2>
        <p className="text-gray-600">
          您的报名信息已提交，请等待确认
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Ticket className="w-5 h-5 mr-2 text-primary-600" />
          报名凭证
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600">报名编号</span>
            <span className="font-mono text-sm font-medium text-gray-900">
              #{registration.id}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600">活动名称</span>
            <span className="font-medium text-gray-900">
              {registration.eventTitle}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600 flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              活动日期
            </span>
            <span className="font-medium text-gray-900">
              {formatDate(registration.eventDate)}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600 flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              活动时间
            </span>
            <span className="font-medium text-gray-900">
              {registration.eventTime}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600 flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              活动地点
            </span>
            <span className="font-medium text-gray-900">
              {registration.eventLocation}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600">报名人</span>
            <span className="font-medium text-gray-900">
              {registration.name}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600">报名人数</span>
            <span className="font-medium text-gray-900">
              {registration.numberOfPeople} 人
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600">报名状态</span>
            {getStatusBadge(registration.status)}
          </div>

          <div className="flex items-center justify-between py-2">
            <span className="text-gray-600">提交时间</span>
            <span className="font-medium text-gray-900 text-sm">
              {formatDateTime(registration.registeredAt)}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-6">
        <p className="text-sm text-blue-800">
          <strong>提示：</strong>我们已将报名确认信息发送至您的邮箱 <span className="font-medium">{registration.email}</span>，请注意查收。如有疑问，请联系活动主办方。
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          to="/my-registrations"
          className="btn-primary flex-1 flex items-center justify-center"
        >
          查看我的报名
          <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
        <Link
          to="/"
          className="btn-secondary flex-1 flex items-center justify-center"
        >
          <Home className="w-4 h-4 mr-2" />
          返回首页
        </Link>
      </div>
    </div>
  )
}

export default RegistrationSuccess
