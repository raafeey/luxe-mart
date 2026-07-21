import { request } from './client'

export const getSearchKeywords = () =>
  request({ url: '/search/keyword', method: 'get' })

export const searchProducts = (params) =>
  request({ url: '/products', method: 'get', params })
