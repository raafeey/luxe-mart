import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Package, Home } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function PaySuccess() {
  return (
    <div className="container-x py-16 lg:py-24">
      <div className="max-w-xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 16 }}
          className="relative h-32 w-32 lg:h-40 lg:w-40 mx-auto rounded-full bg-brand-gradient flex items-center justify-center shadow-glow"
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
          >
            <Check className="h-16 w-16 lg:h-20 lg:w-20 text-white" strokeWidth={3} />
          </motion.div>
          <motion.div
            className="absolute inset-0 rounded-full"
            initial={{ scale: 1, opacity: 0.4 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeOut' }}
            style={{
              background:
                'radial-gradient(circle, rgba(168,85,247,0.55) 0%, rgba(168,85,247,0) 70%)',
            }}
          />
        </motion.div>

        <motion.h1
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-3xl lg:text-4xl font-extrabold text-ink-900"
        >
          Order confirmed!
        </motion.h1>
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-3 text-base text-ink-500 max-w-md mx-auto"
        >
          Thanks for shopping with Luxe Mart. We'll send you a notification as
          soon as your order ships.
        </motion.p>

        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Link to="/order/list?type=1">
            <Button size="xl" iconLeft={<Package className="h-4 w-4" />}>
              View my orders
            </Button>
          </Link>
          <Link to="/">
            <Button size="xl" variant="outline" iconLeft={<Home className="h-4 w-4" />}>
              Back to shop
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-brand-gradient-soft border border-brand-100"
        >
          <span className="h-8 w-8 rounded-xl bg-white flex items-center justify-center">
            🎁
          </span>
          <div className="text-left">
            <p className="text-sm font-semibold text-ink-900">
              You earned points!
            </p>
            <p className="text-xs text-ink-600">
              Redeem on your next premium purchase.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
