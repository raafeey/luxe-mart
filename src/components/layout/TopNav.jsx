import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Search } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

export default function TopNav({
  title,
  showSearch = false,
  transparent = false,
  rightSlot,
  onBack,
}) {
  const navigate = useNavigate()
  const handleBack = () => {
    if (onBack) return onBack()
    if (window.history.length > 1) navigate(-1)
    else navigate('/')
  }

  return (
    <motion.div
      initial={{ y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={cn(
        'sticky top-0 z-30 flex items-center justify-between px-3 py-2.5',
        transparent
          ? 'bg-transparent'
          : 'glass border-b border-white/40',
      )}
    >
      <button
        onClick={handleBack}
        className="h-9 w-9 rounded-full bg-white/80 backdrop-blur flex items-center justify-center text-ink-700 hover:bg-white"
        aria-label="Back"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <h1 className="flex-1 text-center text-base font-semibold text-ink-900 truncate px-3">
        {title}
      </h1>

      <div className="flex items-center gap-1">
        {showSearch && (
          <button
            onClick={() => navigate('/search')}
            className="h-9 w-9 rounded-full bg-white/80 backdrop-blur flex items-center justify-center text-ink-700 hover:bg-white"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </button>
        )}
        {rightSlot ? (
          rightSlot
        ) : (
          <span className="h-9 w-9 block" aria-hidden />
        )}
      </div>
    </motion.div>
  )
}
