import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Search } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-white via-[#FAFAFA] to-white">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 14 }}
        className="text-[140px] lg:text-[200px] font-black leading-none text-gradient tracking-tighter"
      >
        404
      </motion.div>
      <motion.h1
        initial={{ y: 8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-2 text-2xl lg:text-3xl font-extrabold text-ink-900"
      >
        Lost in the aisle
      </motion.h1>
      <motion.p
        initial={{ y: 8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-2 max-w-md text-base text-ink-500"
      >
        The page you're looking for doesn't exist or has been moved. Let's get
        you back to something premium.
      </motion.p>
      <motion.div
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        <Link to="/">
          <Button size="lg" iconLeft={<Home className="h-4 w-4" />}>
            Take me home
          </Button>
        </Link>
        <Link to="/products">
          <Button size="lg" variant="outline" iconLeft={<Search className="h-4 w-4" />}>
            Browse store
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}
