import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/cn'

export default function Sheet({
  open,
  onClose,
  title,
  children,
  className,
  hideClose = false,
}) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-ink-900/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.4 }}
            onDragEnd={(_, info) => info.offset.y > 100 && onClose?.()}
            className={cn(
              'fixed left-0 right-0 bottom-0 z-50 mx-auto max-w-[480px] rounded-t-3xl bg-white shadow-luxe',
              className,
            )}
          >
            <div className="flex justify-center pt-2.5 pb-1">
              <div className="h-1.5 w-12 rounded-full bg-ink-200" />
            </div>
            {(title || !hideClose) && (
              <div className="flex items-center justify-between px-5 py-3 border-b border-ink-100">
                <h3 className="text-base font-semibold text-ink-900">
                  {title}
                </h3>
                {!hideClose && (
                  <button
                    onClick={onClose}
                    className="h-8 w-8 rounded-full bg-ink-100 flex items-center justify-center text-ink-600 hover:bg-ink-200"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}
            <div className="max-h-[75vh] overflow-y-auto">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
