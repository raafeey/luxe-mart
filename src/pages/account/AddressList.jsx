import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Plus, Pencil } from 'lucide-react'
import { getAddressList } from '@/api/address'
import { useUserStore } from '@/stores/userStore'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Skeleton from '@/components/ui/Skeleton'
import EmptyState from '@/components/ui/EmptyState'
import AccountSidebar from '@/components/layout/AccountSidebar'

export default function AddressList() {
  const navigate = useNavigate()
  const setContactId = useUserStore((s) => s.setContactId)
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [limit, setLimit] = useState(20)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    getAddressList({ limit, page: 1 })
      .then((res) => mounted && setList(res?.data?.list ?? res?.data ?? []))
      .catch(() => mounted && setList([]))
      .finally(() => mounted && setLoading(false))
    return () => {
      mounted = false
    }
  }, [limit])

  const handleEdit = (id) => {
    setContactId(id)
    navigate('/account/addresses/edit')
  }
  const handleNew = () => {
    setContactId(null)
    navigate('/account/addresses/edit')
  }

  return (
    <div className="container-wide py-8 lg:py-10">
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-3">
          <AccountSidebar />
        </div>

        <div className="lg:col-span-9">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <h1 className="text-2xl lg:text-3xl font-extrabold text-ink-900">
                Address book
              </h1>
              <p className="mt-1 text-sm text-ink-500">
                Manage shipping addresses for faster checkout.
              </p>
            </div>
            <Button onClick={handleNew} iconLeft={<Plus className="h-4 w-4" />}>
              Add address
            </Button>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-32 rounded-3xl" />
              ))}
            </div>
          ) : list.length === 0 ? (
            <EmptyState
              title="No addresses yet"
              description="Add your first address to start ordering."
              action={
                <Button onClick={handleNew} iconLeft={<Plus className="h-4 w-4" />}>
                  Add address
                </Button>
              }
            />
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {list.map((addr, i) => (
                <motion.div
                  key={addr.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="rounded-3xl bg-white border border-ink-100 p-5 shadow-soft hover:shadow-luxe transition"
                >
                  <div className="flex gap-3">
                    <div className="h-11 w-11 rounded-2xl bg-brand-gradient-soft flex items-center justify-center shrink-0">
                      <MapPin className="h-4 w-4 text-brand-700" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-ink-900">
                          {addr.real_name || addr.realName}
                        </p>
                        <p className="text-sm text-ink-600">{addr.phone}</p>
                        {(addr.is_default === 1 || addr.isDefault === 1) && (
                          <Badge size="xs" variant="brand">
                            Default
                          </Badge>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-ink-500 leading-relaxed">
                        {addr.user_address || addr.userAddress ||
                          [addr.province, addr.city, addr.district, addr.detail]
                            .filter(Boolean)
                            .join(' ')}
                      </p>
                    </div>
                    <button
                      onClick={() => handleEdit(addr.id)}
                      className="h-9 w-9 rounded-full bg-ink-50 hover:bg-ink-100 flex items-center justify-center text-ink-600"
                      aria-label="Edit"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {list.length > 0 && list.length >= limit && (
            <div className="flex justify-center pt-6">
              <Button
                variant="subtle"
                size="md"
                onClick={() => setLimit((l) => l + 10)}
              >
                Load more
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
