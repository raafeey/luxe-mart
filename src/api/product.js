import { request } from './client'

export const getProductList = (params) =>
  request({ url: '/products', method: 'get', params })

export const getProductDetail = (id) =>
  request({ url: `/product/detail/${id}`, method: 'get' })
