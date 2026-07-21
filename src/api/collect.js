import { request } from './client'

/** type: 'collect' | 'foot' */
export const getCollectList = (params) =>
  request({ url: `/collect/user`, method: 'get', params })

export const addCollect = (data) =>
  request({ url: '/collect/add', method: 'post', data })

export const deleteCollect = (data) =>
  request({ url: '/collect/del', method: 'post', data })

export const deleteCollects = (data) =>
  request({ url: `/collect/dels/${data.productIds}`, method: 'post', data })
