import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AlertTriangle, Home, RefreshCw } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function ErrorPage() {
  const [msg, setMsg] = useState('Something went wrong on the server.')

  useEffect(() => {
    const stored = sessionStorage.getItem('errMsg')
    if (stored) setMsg(stored)
  }, [])

  return (
    <div className="container-x py-20 lg:py-32">
      <div className="max-w-xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 16 }}
          className="h-28 w-28 mx-auto rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center"
        >
          <AlertTriangle className="h-10 w-10 text-amber-500" strokeWidth={2} />
        </motion.div>
        <h1 className="mt-6 text-3xl lg:text-4xl font-extrabold text-ink-900">
          Something went wrong
        </h1>
        <p className="mt-3 text-base text-ink-500 max-w-md mx-auto">{msg}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/">
            <Button size="lg" iconLeft={<Home className="h-4 w-4" />}>
              Back home
            </Button>
          </Link>
          <Button
            size="lg"
            variant="outline"
            onClick={() => window.location.reload()}
            iconLeft={<RefreshCw className="h-4 w-4" />}
          >
            Try again
          </Button>
        </div>
      </div>
    </div>
  )
}
