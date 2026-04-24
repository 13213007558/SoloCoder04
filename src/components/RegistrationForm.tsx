import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { registrationService } from '../data'
import type { Event, RegistrationFormData } from '../types'

const registrationSchema = z.object({
  name: z
    .string()
    .min(2, '姓名至少需要2个字符')
    .max(50, '姓名不能超过50个字符'),
  phone: z
    .string()
    .regex(/^1[3-9]\d{9}$/, '请输入有效的手机号码'),
  email: z
    .string()
    .email('请输入有效的邮箱地址'),
  company: z
    .string()
    .max(100, '公司名称不能超过100个字符')
    .optional(),
  position: z
    .string()
    .max(50, '职位不能超过50个字符')
    .optional(),
  numberOfPeople: z
    .number()
    .int('人数必须是整数')
    .min(1, '至少报名1人')
    .max(10, '最多报名10人'),
  specialRequirements: z
    .string()
    .max(500, '特殊要求不能超过500个字符')
    .optional(),
})

type FormData = z.infer<typeof registrationSchema>

interface RegistrationFormProps {
  event: Event
  onSuccess: (registrationId: string) => void
  onCancel: () => void
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({
  event,
  onSuccess,
  onCancel,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      company: '',
      position: '',
      numberOfPeople: 1,
      specialRequirements: '',
    },
  })

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))

      const registration = registrationService.createRegistration(
        event.id,
        data as RegistrationFormData
      )

      if (registration) {
        reset()
        onSuccess(registration.id)
      } else {
        setSubmitError('报名失败，可能是活动已满员或信息有误')
      }
    } catch (error) {
      setSubmitError('提交时发生错误，请稍后重试')
    } finally {
      setIsSubmitting(false)
    }
  }

  const remainingCapacity = event.capacity - event.registeredCount

  return (
    <div className="card p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          活动报名
        </h3>
        <p className="text-sm text-gray-600">
          请填写以下信息完成报名，带 <span className="text-red-500">*</span> 为必填项
        </p>
      </div>

      {submitError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
          <AlertCircle className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-red-700">{submitError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="form-group">
            <label className="form-label">
              姓名 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register('name')}
              className={`input-field ${errors.name ? 'border-red-500' : ''}`}
              placeholder="请输入您的姓名"
            />
            {errors.name && (
              <p className="error-message">{errors.name.message}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              手机号码 <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              {...register('phone')}
              className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
              placeholder="请输入手机号码"
            />
            {errors.phone && (
              <p className="error-message">{errors.phone.message}</p>
            )}
          </div>

          <div className="form-group md:col-span-2">
            <label className="form-label">
              邮箱地址 <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              {...register('email')}
              className={`input-field ${errors.email ? 'border-red-500' : ''}`}
              placeholder="请输入邮箱地址"
            />
            {errors.email && (
              <p className="error-message">{errors.email.message}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              公司名称
            </label>
            <input
              type="text"
              {...register('company')}
              className={`input-field ${errors.company ? 'border-red-500' : ''}`}
              placeholder="请输入公司名称（选填）"
            />
            {errors.company && (
              <p className="error-message">{errors.company.message}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              职位
            </label>
            <input
              type="text"
              {...register('position')}
              className={`input-field ${errors.position ? 'border-red-500' : ''}`}
              placeholder="请输入职位（选填）"
            />
            {errors.position && (
              <p className="error-message">{errors.position.message}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              报名人数 <span className="text-red-500">*</span>
            </label>
            <select
              {...register('numberOfPeople', { valueAsNumber: true })}
              className={`input-field ${errors.numberOfPeople ? 'border-red-500' : ''}`}
            >
              {Array.from({ length: Math.min(remainingCapacity, 10) }, (_, i) => i + 1).map(num => (
                <option key={num} value={num}>
                  {num} 人
                </option>
              ))}
            </select>
            {errors.numberOfPeople && (
              <p className="error-message">{errors.numberOfPeople.message}</p>
            )}
            <p className="text-xs text-gray-500 mt-1">
              剩余名额：{remainingCapacity} 人
            </p>
          </div>

          <div className="form-group md:col-span-2">
            <label className="form-label">
              特殊要求
            </label>
            <textarea
              {...register('specialRequirements')}
              className={`input-field resize-none ${errors.specialRequirements ? 'border-red-500' : ''}`}
              rows={3}
              placeholder="如有特殊要求请在此说明（选填，最多500字）"
            />
            {errors.specialRequirements && (
              <p className="error-message">{errors.specialRequirements.message}</p>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <p>活动：<span className="font-medium text-gray-900">{event.title}</span></p>
              <p>时间：<span className="font-medium text-gray-900">{event.date} {event.time}</span></p>
            </div>
            <div className="text-right">
              {event.price === 0 ? (
                <p className="text-lg font-semibold text-green-600">免费</p>
              ) : (
                <p className="text-lg font-semibold text-primary-600">
                  ¥{event.price} / 人
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary"
            disabled={isSubmitting}
          >
            取消
          </button>
          <button
            type="submit"
            className="btn-primary flex items-center justify-center min-w-32"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                提交中...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                确认报名
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default RegistrationForm
