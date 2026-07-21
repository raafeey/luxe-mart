import { createBrowserRouter } from 'react-router-dom'
import AppShell from '@/components/layout/AppShell'
import AdminShell from '@/components/layout/AdminShell'
import RequireAuth from '@/components/auth/RequireAuth'

import Home from '@/pages/Home'
import Category from '@/pages/Category'
import ProductList from '@/pages/ProductList'
import ProductDetail from '@/pages/ProductDetail'
import Search from '@/pages/Search'
import Cart from '@/pages/Cart'
import Login from '@/pages/auth/Login'
import Register from '@/pages/auth/Register'
import AccountIndex from '@/pages/account/Index'
import Wallet from '@/pages/account/Wallet'
import Favorites from '@/pages/account/Favorites'
import AddressList from '@/pages/account/AddressList'
import AddressForm from '@/pages/account/AddressForm'
import ChangePassword from '@/pages/account/ChangePassword'
import OrderCreate from '@/pages/order/Create'
import PaySuccess from '@/pages/order/PaySuccess'
import OrderList from '@/pages/order/List'
import OrderDetail from '@/pages/order/Detail'
import ErrorPage from '@/pages/ErrorPage'
import NotFound from '@/pages/NotFound'

// Admin pages
import AdminDashboard from '@/pages/admin/Dashboard'
import AdminProducts from '@/pages/admin/Products'
import AdminCategories from '@/pages/admin/Categories'
import AdminOrders from '@/pages/admin/Orders'
import AdminBanners from '@/pages/admin/Banners'

const guard = (el) => <RequireAuth>{el}</RequireAuth>

const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/category', element: <Category /> },
      { path: '/products', element: <ProductList /> },
      { path: '/product/:id', element: <ProductDetail /> },
      { path: '/search', element: <Search /> },
      { path: '/cart', element: guard(<Cart />) },
      { path: '/login', element: <Login />, handle: { fullBleed: true } },
      { path: '/register', element: <Register />, handle: { fullBleed: true } },
      { path: '/account', element: guard(<AccountIndex />) },
      { path: '/account/wallet', element: guard(<Wallet />) },
      { path: '/account/favorites', element: guard(<Favorites />) },
      { path: '/account/footprints', element: guard(<Favorites />) },
      { path: '/account/addresses', element: guard(<AddressList />) },
      { path: '/account/addresses/edit', element: guard(<AddressForm />) },
      { path: '/account/change-password', element: guard(<ChangePassword />) },
      { path: '/order/create', element: guard(<OrderCreate />) },
      { path: '/order/pay-success', element: guard(<PaySuccess />) },
      { path: '/order/list', element: guard(<OrderList />) },
      { path: '/order/:key', element: guard(<OrderDetail />) },
      { path: '/error', element: <ErrorPage /> },
      { path: '*', element: <NotFound />, handle: { fullBleed: true } },
    ],
  },
  {
    // Router-level auth guard: unauthenticated users are redirected before the
    // admin shell ever mounts. AdminShell then verifies the admin role (LM-19).
    element: guard(<AdminShell />),
    children: [
      { path: '/admin', element: <AdminDashboard /> },
      { path: '/admin/products', element: <AdminProducts /> },
      { path: '/admin/categories', element: <AdminCategories /> },
      { path: '/admin/orders', element: <AdminOrders /> },
      { path: '/admin/banners', element: <AdminBanners /> },
    ],
  },
])

export default router
