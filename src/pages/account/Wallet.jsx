import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Wallet as WalletIcon, TrendingUp, TrendingDown, Sparkles } from 'lucide-react'
import Button from '@/components/ui/Button'
import Skeleton from '@/components/ui/Skeleton'
import AccountSidebar from '@/components/layout/AccountSidebar'
import { getBalance, getPrepaidPlan, prepaid } from '@/api/wallet'
import { prettyPrice } from '@/lib/format'

export default function Wallet() {
  const [account, setAccount] = useState(null)
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [rechargingId, setRechargingId] = useState(null)

  const refresh = async () => {
    try {
      const [a, p] = await Promise.all([getBalance(), getPrepaidPlan()])
      setAccount(a?.data ?? {})
      setPlans(p?.data?.rechargePriceWays ?? [])
    } catch {}
    finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  const handleRecharge = async (id) => {
    setRechargingId(id)
    try {
      await prepaid({ rechar_id: id })
      toast.success('Recharged successfully')
      refresh()
    } catch (e) {
      toast.error(e?.message || 'Could not recharge')
    } finally {
      setRechargingId(null)
    }
  }

  return (
    <div className="container-wide py-8 lg:py-10">
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-3">
          <AccountSidebar />
        </div>

        <div className="lg:col-span-9 space-y-6">
          {loading ? (
            <>
              <Skeleton className="h-44 rounded-3xl" />
              <Skeleton className="h-44 rounded-3xl" />
            </>
          ) : (
            <>
              {/* Hero stat card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl bg-brand-gradient text-white p-6 lg:p-8 shadow-luxe relative overflow-hidden"
              >
                <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/15 blur-3xl" />
                <div className="relative grid md:grid-cols-2 gap-6 items-center">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-80">
                      Total assets
                    </p>
                    <p className="mt-2 text-5xl lg:text-6xl font-black tracking-tight">
                      {prettyPrice(account?.nowMoney || 0)}
                    </p>
                    <p className="mt-3 text-sm opacity-90">
                      Spendable balance for orders, points and member benefits.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white/15 backdrop-blur p-4">
                      <p className="flex items-center gap-1.5 text-[10px] opacity-80 uppercase tracking-widest">
                        <TrendingUp className="h-3 w-3" /> Top-ups
                      </p>
                      <p className="mt-1 text-xl lg:text-2xl font-bold">
                        {prettyPrice(account?.recharge || 0)}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white/15 backdrop-blur p-4">
                      <p className="flex items-center gap-1.5 text-[10px] opacity-80 uppercase tracking-widest">
                        <TrendingDown className="h-3 w-3" /> Spent
                      </p>
                      <p className="mt-1 text-xl lg:text-2xl font-bold">
                        {prettyPrice(account?.orderStatusSum || 0)}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white/15 backdrop-blur p-4 col-span-2 flex items-center gap-3">
                      <WalletIcon className="h-5 w-5 opacity-80" />
                      <div>
                        <p className="text-xs opacity-80">Member tier</p>
                        <p className="text-sm font-semibold">Luxe · Standard</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Plans */}
              <div className="rounded-3xl bg-white border border-ink-100 shadow-soft overflow-hidden">
                <div className="px-6 py-4 border-b border-ink-100 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-ink-900">Top up</h2>
                    <p className="text-[11px] text-ink-500 mt-0.5">
                      Demo top-up — no real payment is processed.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-widest uppercase text-brand-600">
                    <Sparkles className="h-3 w-3" /> Member perks
                  </span>
                </div>
                {plans.length === 0 ? (
                  <p className="p-10 text-center text-sm text-ink-400">
                    No top-up plans available right now.
                  </p>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
                    {plans.map((p, i) => (
                      <motion.div
                        key={p.id ?? i}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="rounded-2xl border border-ink-100 p-5 hover:border-brand-300 hover:shadow-luxe transition"
                      >
                        <p className="text-[10px] font-bold tracking-widest uppercase text-brand-600">
                          Top up
                        </p>
                        <p className="mt-1 text-3xl font-extrabold text-ink-900">
                          {prettyPrice(p.value?.price ?? p.price)}
                        </p>
                        <p className="mt-2 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700">
                          +{prettyPrice(p.value?.give_price ?? p.give_price ?? 0)} bonus
                        </p>
                        <Button
                          className="mt-4"
                          block
                          loading={rechargingId === p.id}
                          onClick={() => handleRecharge(p.id)}
                        >
                          Top up now
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
