import { request } from './client'

/** Confirm an order draft (returns cart info + addresses to populate Create page) */
export const confirmOrder = (data) =>
  request({ url: '/order/confirm', method: 'post', data })

/** Compute totals (priceInfo) for the given draft key + address/coupon/payType */
export const computeOrder = (key, data) =>
  request({ url: `/order/computed/${key}`, method: 'post', data })

/** Submit the order */
export const createOrder = (key, data) =>
  request({ url: `/order/create/${key}`, method: 'post', data })

export const cancelOrder = (data) =>
  request({ url: '/order/cancel', method: 'post', data })

export const payOrder = (data) =>
  request({ url: '/order/pay', method: 'post', data })

export const takeOrder = (data) =>
  request({ url: '/order/take', method: 'post', data })

export const deleteOrder = (data) =>
  request({ url: '/order/del', method: 'post', data })

export const getOrderList = (params) =>
  request({ url: '/order/list', method: 'get', params })

export const getOrderDetail = (key) =>
  request({ url: `/order/detail/${key}`, method: 'get' })
