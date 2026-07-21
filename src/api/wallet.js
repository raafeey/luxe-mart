import { request } from './client'

export const getBalance = () =>
  request({ url: '/user/balance', method: 'get' })

export const getPrepaidPlan = () =>
  request({ url: '/recharge/index', method: 'get' })

export const prepaid = (data) =>
  request({ url: '/recharge/test', method: 'post', data })
