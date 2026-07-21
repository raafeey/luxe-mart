import { useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import AdminSidebar from '@/components/admin/AdminSidebar'
import { useUserStore } from '@/stores/userStore'
import { getUserInfo } from '@/api/auth'

export default function AdminShell() {
  const navigate = useNavigate()
  const { user, token, setUser, reset } = useUserStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    if (!token) {
      navigate('/login', { replace: true })
      return
    }
    getUserInfo()
      .then((res) => {
        const u = res?.data
        if (!u || u.role !== 'admin') {
          reset()
          navigate('/login', { replace: true })
          return
        }
        setUser(u)
      })
      .catch(() => {
        reset()
        navigate('/login', { replace: true })
      })
      .finally(() => setChecking(false))
  }, [token])

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ink-50">
        <div className="h-8 w-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-ink-50">
      {/* Mobile header */}
      <div className="lg:hidden sticky top-0 z-30 bg-white border-b border-ink-100 px-4 py-3 flex items-center justify-between">
        <span className="text-lg font-extrabold"><span className="text-gradient">Luxe</span> Mart Admin</span>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-xl hover:bg-ink-100">
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Sidebar */}
      {sidebarOpen && <AdminSidebar onClose={() => setSidebarOpen(false)} />}
      <div className="hidden lg:block fixed top-0 left-0 bottom-0 w-72">
        <AdminSidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Content */}
      <div className="lg:pl-72">
        <main className="p-4 lg:p-8 max-w-7xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
