import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Lock, ShieldCheck } from 'lucide-react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import AccountSidebar from '@/components/layout/AccountSidebar'
import { changePassword, logout } from '@/api/auth'
import { useUserStore } from '@/stores/userStore'

export default function ChangePassword() {
  const navigate = useNavigate()
  const { reset } = useUserStore()
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = async (values) => {
    if (!values.pwd || !values.newpwd || !values.rpwd) {
      toast.error('Fill in all fields')
      return
    }
    if (values.newpwd.length < 6) {
      toast.error('New password must be at least 6 characters')
      return
    }
    if (values.newpwd !== values.rpwd) {
      toast.error('New passwords do not match')
      return
    }
    setSubmitting(true)
    try {
      await changePassword({ password: values.pwd, newPassword: values.newpwd })
      toast.success('Password updated. Please sign in again.')
      await logout().catch(() => {})
      reset()
      setTimeout(() => navigate('/login'), 600)
    } catch (e) {
      toast.error(e?.message || 'Could not change password')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container-wide py-8 lg:py-10">
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-3">
          <AccountSidebar />
        </div>

        <div className="lg:col-span-9 max-w-xl">
          <h1 className="text-2xl lg:text-3xl font-extrabold text-ink-900">
            Change password
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            For your security, you will be signed out after changing your
            password.
          </p>

          <motion.form
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="mt-6 rounded-3xl bg-white border border-ink-100 shadow-soft p-6 space-y-5"
          >
            <div className="rounded-2xl bg-brand-gradient-soft border border-brand-100 p-4 flex gap-3">
              <ShieldCheck className="h-5 w-5 text-brand-700 shrink-0 mt-0.5" />
              <p className="text-xs text-ink-700 leading-relaxed">
                Choose a strong password with at least 6 characters.
                A mix of letters, numbers and symbols is recommended.
              </p>
            </div>

            <Input
              label="Current password"
              type="password"
              placeholder="Enter current password"
              icon={<Lock className="h-4 w-4" />}
              error={errors.pwd?.message}
              {...register('pwd', { required: 'Required' })}
            />
            <Input
              label="New password"
              type="password"
              placeholder="6+ characters"
              icon={<Lock className="h-4 w-4" />}
              error={errors.newpwd?.message}
              {...register('newpwd', {
                required: 'Required',
                minLength: { value: 6, message: 'Minimum 6 characters' },
              })}
            />
            <Input
              label="Confirm new password"
              type="password"
              placeholder="Type it again"
              icon={<Lock className="h-4 w-4" />}
              error={errors.rpwd?.message}
              {...register('rpwd', { required: 'Required' })}
            />

            <div className="pt-2 flex gap-3">
              <Button type="submit" size="lg" loading={submitting}>
                Update password
              </Button>
              <Button
                size="lg"
                type="button"
                variant="ghost"
                onClick={() => navigate('/account')}
              >
                Cancel
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </div>
  )
}
