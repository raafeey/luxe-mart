import { request } from './client'

export const getCategories = () =>
  request({ url: '/category', method: 'get' })
