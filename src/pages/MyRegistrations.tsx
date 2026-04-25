import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Ticket,
  XCircle,
  CheckCircle,
  AlertCircle,
  Clock as ClockIcon,
  ChevronRight,
  Plus,
  Trash2,
  Phone,
  Mail,
} from 'lucide-react'
import { registrationService } from '../data'
import type { Registration } from '../types'

type FilterStatus = 'all' | Registration['status']

const MyRegistrations: React.FC = () => {
  const [registrations, setRegistrations] = useState<Registration[]>(
    registrationService.getAllRegistrations()
  )
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all')
  const [cancellingId, setCancellingId] = useState<string | null>(null)
  const [showCancelConfirm, setShowCancelConfirm] = useState<string | null>(null)
  const [confirmingId, setConfirmingId] = useState<string | null>(null)

  const filteredRegistrations = useMemo(() => {
    if (filterStatus === 'all') return registrations
    return registrations.filter(reg => reg.status === filterStatus)
  }, [registrations, filterStatus])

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

  const getStatusConfig = (status: Registration['status']) => {
    const configs: Record<Registration['status'], { bg: string; text: string; label: string; icon: React.ReactNode }> = {
      pending: {
        bg: 'bg-yellow-100',
        text: 'text-yellow-800',
        label: '待确认',
        icon: <ClockIcon className="w-4 h-4" />,
      },
      confirmed: {
        bg: 'bg-green-100',
        text: 'text-green-800',
        label: '已确认',
        icon: <CheckCircle className="w-4 h-4" />,
      },
      cancelled: {
        bg: 'bg-red-100',
        text: 'text-red-800',
        label: '已取消',
        icon: <XCircle className="w-4 h-4" />,
      },
    }
    return configs[status]
  }

  const handleCancelRegistration = async (id: string) => {
    setCancellingId(id)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      
      const success = registrationService.cancelRegistration(id)
      if (success) {
        const updatedRegistrations = registrationService.getAllRegistrations()
        setRegistrations([...updatedRegistrations])
        setShowCancelConfirm(null)
      }
    } catch (error) {
      console.error('取消报名失败:', error)
    } finally {
      setCancellingId(null)
    }
  }

  const handleConfirmRegistration = async (id: string) => {
    setConfirmingId(id)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const success = registrationService.confirmRegistration(id)
      if (success) {
        const updatedRegistrations = registrationService.getAllRegistrations()
        setRegistrations([...updatedRegistrations])
      }
    } catch (error) {
      console.error('确认报名失败:', error)
    } finally {
      setConfirmingId(null)
    }
  }

  const filterOptions: { value: FilterStatus; label: string }[] = [
    { value: 'all', label: '全部' },
    { value: 'pending', label: '待确认' },
    { value: 'confirmed', label: '已确认' },
    { value: 'cancelled', label: '已取消' },
  ]

  const stats = useMemo(() => ({
    total: registrations.length,
    pending: registrations.filter(r => r.status === 'pending').length,
    confirmed: registrations.filter(r => r.status === 'confirmed').length,
    cancelled: registrations.filter(r => r.status === 'cancelled').length,
  }), [registrations])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* 顶部固定部分 */}
      <div className="mb-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            我的报名
          </h1>
          <p className="text-gray-600">
            查看和管理您的活动报名记录
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">总报名数</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Ticket className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">待确认</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <ClockIcon className="w-5 h-5 text-yellow-600" />
              </div>
            </div>
          </div>
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">已确认</p>
                <p className="text-2xl font-bold text-green-600">{stats.confirmed}</p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">已取消</p>
                <p className="text-2xl font-bold text-red-600">{stats.cancelled}</p>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <XCircle className="w-5 h-5 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="card p-4 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto">
              <span className="text-sm text-gray-500 flex-shrink-0">筛选：</span>
              <div className="flex gap-2">
                {filterOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setFilterStatus(option.value)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                      filterStatus === option.value
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <Link
              to="/"
              className="btn-primary inline-flex items-center justify-center"
            >
              <Plus className="w-4 h-4 mr-1" />
              浏览更多活动
            </Link>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-gray-600">
            共 <span className="font-semibold text-gray-900">{filteredRegistrations.length}</span> 条报名记录
          </p>
        </div>
      </div>

      {/* 取消报名确认模态框 */}
      {showCancelConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setShowCancelConfirm(null)}
          />
          <div className="relative bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  确认取消报名？
                </h4>
                <p className="text-sm text-gray-600 mb-6">
                  取消报名后，您的名额将被释放给其他用户。此操作无法撤销。
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleCancelRegistration(showCancelConfirm)}
                    disabled={cancellingId !== null}
                    className="inline-flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    {cancellingId !== null ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        处理中...
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 mr-1" />
                        确认取消
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => setShowCancelConfirm(null)}
                    className="inline-flex items-center px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                  >
                    再想想
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 下部滚动部分 */}
      <div className="max-h-[calc(100vh-400px)] overflow-y-auto pr-2">

      {filteredRegistrations.length > 0 ? (
        <div className="space-y-6">
          {filteredRegistrations.map((registration) => {
            const statusConfig = getStatusConfig(registration.status)
            const canCancel = registration.status !== 'cancelled'
            const canConfirm = registration.status === 'pending'

            return (
              <div key={registration.id} className="card overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {registration.eventTitle}
                        </h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.text}`}>
                          {statusConfig.icon}
                          <span className="ml-1">{statusConfig.label}</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="w-4 h-4 mr-2 text-primary-600" />
                          <div>
                            <p className="text-xs text-gray-400">活动日期</p>
                            <p className="font-medium">{formatDate(registration.eventDate)}</p>
                          </div>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="w-4 h-4 mr-2 text-primary-600" />
                          <div>
                            <p className="text-xs text-gray-400">活动时间</p>
                            <p className="font-medium">{registration.eventTime}</p>
                          </div>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="w-4 h-4 mr-2 text-primary-600" />
                          <div>
                            <p className="text-xs text-gray-400">活动地点</p>
                            <p className="font-medium">{registration.eventLocation}</p>
                          </div>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Users className="w-4 h-4 mr-2 text-primary-600" />
                          <div>
                            <p className="text-xs text-gray-400">报名人数</p>
                            <p className="font-medium">{registration.numberOfPeople} 人</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
                        <div className="text-sm">
                          <p className="text-xs text-gray-400">报名人</p>
                          <p className="font-medium text-gray-900">{registration.name}</p>
                        </div>
                        <div className="text-sm">
                          <p className="text-xs text-gray-400">联系方式</p>
                          <p className="font-medium text-gray-900 flex items-center">
                            <Phone className="w-3 h-3 mr-1 text-gray-400" />
                            {registration.phone}
                          </p>
                        </div>
                        <div className="text-sm">
                          <p className="text-xs text-gray-400">邮箱</p>
                          <p className="font-medium text-gray-900 flex items-center">
                            <Mail className="w-3 h-3 mr-1 text-gray-400" />
                            {registration.email}
                          </p>
                        </div>
                        <div className="text-sm">
                          <p className="text-xs text-gray-400">报名编号</p>
                          <p className="font-mono font-medium text-gray-900">#{registration.id}</p>
                        </div>
                      </div>

                      {registration.company && (
                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="text-sm">
                              <p className="text-xs text-gray-400">公司名称</p>
                              <p className="font-medium text-gray-900">{registration.company}</p>
                            </div>
                            {registration.position && (
                              <div className="text-sm">
                                <p className="text-xs text-gray-400">职位</p>
                                <p className="font-medium text-gray-900">{registration.position}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {registration.specialRequirements && (
                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <p className="text-xs text-gray-400 mb-1">特殊要求</p>
                          <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                            {registration.specialRequirements}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex lg:flex-col items-center lg:items-end gap-3">
                      <p className="text-xs text-gray-400">
                        提交时间：{formatDateTime(registration.registeredAt)}
                      </p>
                      
                      <div className="flex items-center gap-2">
                        {canConfirm && (
                          <button
                            onClick={() => handleConfirmRegistration(registration.id)}
                            disabled={confirmingId === registration.id}
                            className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
                          >
                            {confirmingId === registration.id ? (
                              <div className="w-4 h-4 border-2 border-green-600 border-t-transparent rounded-full animate-spin mr-1" />
                            ) : (
                              <CheckCircle className="w-4 h-4 mr-1" />
                            )}
                            确认报名
                          </button>
                        )}
                        
                        {canCancel && (
                          <button
                            onClick={() => setShowCancelConfirm(registration.id)}
                            className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            取消报名
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-16 card">
          <Ticket className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            暂无报名记录
          </h3>
          <p className="text-gray-500 mb-6">
            {filterStatus !== 'all' 
              ? `当前筛选条件下没有报名记录，试试其他筛选条件吧`
              : `您还没有报名任何活动，去浏览一下精彩活动吧`
            }
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/" className="btn-primary inline-flex items-center">
              <Plus className="w-4 h-4 mr-1" />
              浏览活动
            </Link>
            {filterStatus !== 'all' && (
              <button
                onClick={() => setFilterStatus('all')}
                className="btn-secondary inline-flex items-center"
              >
                <ChevronRight className="w-4 h-4 mr-1 rotate-180" />
                查看全部
              </button>
            )}
          </div>
        </div>
      )}
      </div>
    </div>
  )
}

export default MyRegistrations
