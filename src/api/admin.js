import { request } from './client'

// ─── Dashboard ───
export const getDashboardStats = () =>
  request({ url: '/admin/orders/stats/summary', method: 'get' })

// ─── Products ───
export const getAdminProducts = (params) =>
  request({ url: '/admin/products', method: 'get', params })

export const getAdminProduct = (id) =>
  request({ url: `/admin/products/${id}`, method: 'get' })

export const createProduct = (data) =>
  request({ url: '/admin/products', method: 'post', data })

export const updateProduct = (id, data) =>
  request({ url: `/admin/products/${id}`, method: 'put', data })

export const deleteProduct = (id) =>
  request({ url: `/admin/products/${id}`, method: 'delete' })

export const uploadImage = (file) => {
  const formData = new FormData()
  formData.append('file', file)
  return request({
    url: '/admin/products/upload',
    method: 'post',
    data: formData,
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

// ─── Categories ───
export const getAdminCategories = () =>
  request({ url: '/admin/categories', method: 'get' })

export const createCategory = (data) =>
  request({ url: '/admin/categories', method: 'post', data })

export const updateCategory = (id, data) =>
  request({ url: `/admin/categories/${id}`, method: 'put', data })

export const deleteCategory = (id) =>
  request({ url: `/admin/categories/${id}`, method: 'delete' })

// ─── Orders ───
export const getAdminOrders = (params) =>
  request({ url: '/admin/orders', method: 'get', params })

export const getAdminOrder = (orderId) =>
  request({ url: `/admin/orders/${orderId}`, method: 'get' })

export const updateOrderStatus = (orderId, data) =>
  request({ url: `/admin/orders/${orderId}/status`, method: 'put', data })

export const deleteOrder = (orderId) =>
  request({ url: `/admin/orders/${orderId}`, method: 'delete' })

// ─── Banners ───
export const getAdminBanners = () =>
  request({ url: '/admin/banners', method: 'get' })

export const createBanner = (data) =>
  request({ url: '/admin/banners', method: 'post', data })

export const updateBanner = (id, data) =>
  request({ url: `/admin/banners/${id}`, method: 'put', data })

export const deleteBanner = (id) =>
  request({ url: `/admin/banners/${id}`, method: 'delete' })
