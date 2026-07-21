import { request } from './client'

export const getCartList = (params) =>
  request({ url: '/cart/list', method: 'get', params })

export const addToCart = (data) =>
  request({ url: '/cart/add', method: 'post', data })

export const updateCartNum = (data) =>
  request({ url: '/cart/num', method: 'post', data })

export const deleteCart = (data) =>
  request({ url: '/cart/del', method: 'post', data })
