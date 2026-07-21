import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { User, Mail, Lock, KeyRound, Sparkles } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { register as registerUser, sendOTP, verifyOTP } from '@/api/auth'

export default function Register() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [sending, setSending] = useState(false)
  const [emailVerified, setEmailVerified] = useState(false)
  const [verifying, setVerifying] = useState(false)

  useEffect(() => {
    if (countdown <= 0) return
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [countdown])

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm()

  const onSendCode = async () => {
    const email = getValues('email')
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Enter a valid email first')
      return
    }
    setSending(true)
    try {
      await sendOTP({ email, type: 'register' })
      toast.success('Verification code sent to your email')
      setCountdown(60)
    } catch (e) {
      toast.error(e?.message || 'Could not send code')
    } finally {
      setSending(false)
    }
  }

  const onVerifyEmail = async () => {
    const email = getValues('email')
    const code = getValues('captcha')
    if (!code) { toast.error('Enter the verification code'); return }
    setVerifying(true)
    try {
      await verifyOTP({ email, otp: code })
      setEmailVerified(true)
      toast.success('Email verified!')
    } catch (e) {
      toast.error(e?.message || 'Invalid code')
    } finally {
      setVerifying(false)
    }
  }

  const onSubmit = async (values) => {
    if (!emailVerified) {
      toast.error('Please verify your email first')
      return
    }
    if (values.password !== values.confirmPassword) {
      toast.error("Passwords don't match")
      return
    }
    setSubmitting(true)
    try {
      await registerUser({
        email: values.email,
        password: values.password,
        nickname: values.nickname,
        otp: values.captcha,
      })
      toast.success('Account created — please sign in')
      setTimeout(() => navigate('/login'), 600)
    } catch (e) {
      toast.error(e?.message || 'Registration failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      {/* Left — gradient promo */}
      <div className="hidden lg:flex relative bg-brand-gradient text-white overflow-hidden flex-col justify-between p-12 xl:p-16">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-white/15 blur-3xl" />
        <div className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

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
              Join the club
            </span>
          </div>
          <h2 className="text-4xl xl:text-5xl font-extrabold leading-tight">
            Earn points on every order,
            <br /> redeem on premium picks.
          </h2>
          <p className="mt-4 text-white/90 max-w-md">
            Member-only drops, early access to limited stock and tiered
            rewards that grow with every purchase.
          </p>

          <div className="mt-10 space-y-3 max-w-md">
            <BenefitRow num="1" title="Sign up free" desc="No fees, ever." />
            <BenefitRow num="2" title="Shop premium" desc="Curated by editors." />
            <BenefitRow num="3" title="Earn points" desc="Redeem on the next drop." />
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
            Create account
          </p>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-ink-900">
            Join Luxe Mart
          </h1>
          <p className="mt-2 text-sm text-ink-500">
            Already a member?{' '}
            <Link to="/login" className="font-semibold text-gradient">
              Sign in
            </Link>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
            <Input
              label="Nickname"
              placeholder="What should we call you?"
              icon={<User className="h-4 w-4" />}
              error={errors.nickname?.message}
              {...register('nickname', { required: 'Nickname is required' })}
            />
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              icon={<Mail className="h-4 w-4" />}
              error={errors.email?.message}
              disabled={emailVerified}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Invalid email format',
                },
              })}
            />

            {emailVerified ? (
              <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-emerald-50 text-emerald-700">
                <Sparkles className="h-4 w-4" />
                <span className="text-sm font-medium">Email verified ✓</span>
              </div>
            ) : (
              <>
                <Input
                  label="Verification code"
                  placeholder="6-digit code from email"
                  icon={<KeyRound className="h-4 w-4" />}
                  error={errors.captcha?.message}
                  rightSlot={
                    <button
                      type="button"
                      onClick={onSendCode}
                      disabled={sending || countdown > 0}
                      className="px-4 h-8 rounded-full text-xs font-medium text-brand-700 bg-brand-50 hover:bg-brand-100 disabled:opacity-50 whitespace-nowrap"
                    >
                      {countdown > 0 ? `${countdown}s` : sending ? 'Sending…' : 'Send code'}
                    </button>
                  }
                  {...register('captcha', { required: 'Code is required' })}
                />
                <Button type="button" variant="outline" block onClick={onVerifyEmail} loading={verifying}>
                  Verify email
                </Button>
              </>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Password"
                type="password"
                placeholder="6+ chars"
                icon={<Lock className="h-4 w-4" />}
                error={errors.password?.message}
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Min 6 chars' },
                })}
              />
              <Input
                label="Confirm"
                type="password"
                placeholder="Type it again"
                icon={<Lock className="h-4 w-4" />}
                error={errors.confirmPassword?.message}
                {...register('confirmPassword', {
                  required: 'Please confirm',
                })}
              />
            </div>

            <Button type="submit" block size="xl" loading={submitting} disabled={!emailVerified}>
              Create my account
            </Button>

            <p className="pt-2 text-center text-xs text-ink-500">
              By joining you agree to our Terms and Privacy Policy.
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

function BenefitRow({ num, title, desc }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-9 w-9 rounded-full bg-white/15 backdrop-blur border border-white/20 flex items-center justify-center text-sm font-bold">
        {num}
      </span>
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs text-white/80">{desc}</p>
      </div>
    </div>
  )
}
