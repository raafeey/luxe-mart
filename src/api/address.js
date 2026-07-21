import { request } from './client'

export const getAddressList = (params) =>
  request({ url: '/address/list', method: 'get', params })

export const editAddress = (data) =>
  request({ url: '/address/edit', method: 'post', data })

export const deleteAddress = (data) =>
  request({ url: '/address/del', method: 'post', data })

export const getAddressDetail = (id) =>
  request({ url: `/address/detail/${id}`, method: 'get' })
