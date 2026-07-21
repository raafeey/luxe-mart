import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Mail, Lock, Sparkles, ShoppingBag, ShieldCheck, Truck, KeyRound } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { login, getUserInfo, verifyOTP, sendOTP } from '@/api/auth'
import { useUserStore } from '@/stores/userStore'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/'
  const [submitting, setSubmitting] = useState(false)
  const { setToken, setUser } = useUserStore()

  // OTP verification state
  const [otpRequired, setOtpRequired] = useState(false)
  const [otpEmail, setOtpEmail] = useState('')
  const [otpCountdown, setOtpCountdown] = useState(0)
  const [otpSending, setOtpSending] = useState(false)
  const [otpVerifying, setOtpVerifying] = useState(false)

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm()

  const doLogin = (token, user) => {
    setToken(token)
    setUser(user ?? null)
    if (user?.role === 'admin') {
      toast.success('Welcome, admin!')
      setTimeout(() => navigate('/admin', { replace: true }), 300)
    } else {
      toast.success('Welcome back!')
      setTimeout(() => navigate(from, { replace: true }), 300)
    }
  }

  const onResendOTP = async () => {
    setOtpSending(true)
    try {
      await sendOTP({ email: otpEmail, type: 'login' })
      toast.success('Code resent to your email')
      setOtpCountdown(60)
    } catch (e) {
      toast.error(e?.message || 'Could not send code')
    } finally {
      setOtpSending(false)
    }
  }

  const onVerifyOTP = async () => {
    const code = getValues('otp')
    if (!code) { toast.error('Enter the verification code'); return }
    setOtpVerifying(true)
    try {
      await verifyOTP({ email: otpEmail, otp: code })
      // Retry login after verification — backend now trusts verified email
      const res = await login({ email: otpEmail, password: getValues('password') })
      const token = res?.data?.token
      const user = res?.data?.user
      if (!token) throw new Error('Login failed after verification')
      // Set token immediately so subsequent calls are authenticated
      setToken(token)
      // Enrich user data from /userinfo (non-blocking — login user is enough to proceed)
      try {
        const info = await getUserInfo()
        if (info?.data) setUser({ ...user, ...info.data })
        else setUser(user ?? null)
      } catch { setUser(user ?? null) }
      doLogin(token, user)
    } catch (e) {
      toast.error(e?.message || 'Verification failed')
    } finally {
      setOtpVerifying(false)
    }
  }

  const onSubmit = async (values) => {
    setSubmitting(true)
    try {
      const res = await login({
        email: values.email,
        password: values.password,
      })

      // Handle OTP-required response (a distinct outcome, not a failure)
      if (res?.data?.requireOTP) {
        setOtpEmail(res.data.email || values.email)
        setOtpRequired(true)
        setOtpCountdown(60)
        toast.info('Please verify your email. A code has been sent.')
        return
      }

      const token = res?.data?.token
      const user = res?.data?.user
      if (!token) throw new Error('Missing token from server')

      // Set token FIRST so /userinfo request is authenticated
      setToken(token)

      // Enrich user data from /userinfo (non-blocking — basic user is enough)
      let enrichedUser = user ?? null
      try {
        const info = await getUserInfo()
        if (info?.data) enrichedUser = { ...user, ...info.data }
      } catch {
        // /userinfo is supplementary; login success stands on its own
      }
      setUser(enrichedUser)

      doLogin(token, enrichedUser)
    } catch (e) {
      toast.error(e?.message || 'Login failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      {/* Left — gradient promo */}
      <div className="hidden lg:flex relative bg-brand-gradient text-white overflow-hidden flex-col justify-between p-12 xl:p-16">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-white/15 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <Link to="/" className="relative inline-flex items-center gap-2 w-fit">
          <span className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center font-black">
            L
          </span>
          <span className="text-xl font-extrabold tracking-tight">
            Luxe Mart
          </span>
        </Link>

        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur w-fit mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase">
              Member benefits
            </span>
          </div>
          <h2 className="text-4xl xl:text-5xl font-extrabold leading-tight">
            Sign in for a faster,
            <br /> smarter shopping experience.
          </h2>
          <p className="mt-4 text-white/90 max-w-md">
            Earn points on every order, save your favorites and breeze through
            checkout — all in one premium account.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            <Perk icon={<Truck className="h-4 w-4" />} label="Free shipping over ¥199" />
            <Perk icon={<ShieldCheck className="h-4 w-4" />} label="Verified sellers only" />
            <Perk icon={<ShoppingBag className="h-4 w-4" />} label="30-day easy returns" />
          </div>
        </div>

        <p className="relative text-xs text-white/70">
          © {new Date().getFullYear()} Luxe Mart · Curated premium goods
        </p>
      </div>

      {/* Right — form */}
      <div className="relative flex items-center justify-center px-6 py-12 lg:px-12">
        <Link
          to="/"
          className="absolute top-6 right-6 text-sm text-ink-500 hover:text-ink-900"
        >
          ← Back to store
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-8 flex items-center gap-2">
            <span className="h-10 w-10 rounded-xl bg-brand-gradient flex items-center justify-center text-white font-black">
              L
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              <span className="text-gradient">Luxe</span> Mart
            </span>
          </div>

          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-brand-600 mb-2">
            Welcome back
          </p>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-ink-900">
            Sign in to your account
          </h1>
          <p className="mt-2 text-sm text-ink-500">
            New to Luxe Mart?{' '}
            <Link to="/register" className="font-semibold text-gradient">
              Join now
            </Link>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              icon={<Mail className="h-4 w-4" />}
              error={errors.email?.message}
              disabled={otpRequired}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Invalid email format',
                },
              })}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              icon={<Lock className="h-4 w-4" />}
              error={errors.password?.message}
              disabled={otpRequired}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 4, message: 'Password is too short' },
              })}
            />

            {otpRequired && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-3 rounded-2xl bg-brand-50/80 p-4 border border-brand-100"
              >
                <p className="text-sm font-semibold text-brand-800">
                  Verify your email — a code was sent to {otpEmail}
                </p>
                <Input
                  label="Verification code"
                  placeholder="6-digit code"
                  icon={<KeyRound className="h-4 w-4" />}
                  error={errors.otp?.message}
                  rightSlot={
                    <button
                      type="button"
                      onClick={onResendOTP}
                      disabled={otpSending || otpCountdown > 0}
                      className="px-4 h-8 rounded-full text-xs font-medium text-brand-700 bg-white hover:bg-brand-100 disabled:opacity-50 whitespace-nowrap border border-brand-200"
                    >
                      {otpCountdown > 0 ? `${otpCountdown}s` : otpSending ? '…' : 'Resend'}
                    </button>
                  }
                  {...register('otp', { required: 'Code is required' })}
                />
                <Button type="button" variant="outline" block onClick={onVerifyOTP} loading={otpVerifying}>
                  Verify & Sign in
                </Button>
              </motion.div>
            )}

            <Button type="submit" block size="xl" loading={submitting} disabled={otpRequired}>
              Sign in
            </Button>

            <p className="pt-3 text-center text-xs text-ink-500">
              By signing in you agree to our Terms and Privacy Policy.
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

function Perk({ icon, label }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="h-9 w-9 rounded-2xl bg-white/15 backdrop-blur border border-white/20 flex items-center justify-center">
        {icon}
      </span>
      <span className="text-xs leading-snug">{label}</span>
    </div>
  )
}
