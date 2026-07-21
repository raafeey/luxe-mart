import { request } from './client'

export const login = (data) =>
  request({ url: '/auth/login', method: 'post', data })

export const register = (data) =>
  request({ url: '/auth/register', method: 'post', data })

export const sendRegisterCode = (data) =>
  request({ url: '/auth/send-otp', method: 'post', data, timeout: 30000 })

export const logout = () =>
  request({ url: '/auth/logout', method: 'post' })

export const changePassword = (data) =>
  request({ url: '/user/password', method: 'post', data })

export const getUserInfo = () =>
  request({ url: '/userinfo', method: 'get' })

// ─── Email OTP (longer timeout for SMTP) ───
export const sendOTP = (data) =>
  request({ url: '/auth/send-otp', method: 'post', data, timeout: 30000 })

export const verifyOTP = (data) =>
  request({ url: '/auth/verify-otp', method: 'post', data })

export const forgotPassword = (data) =>
  request({ url: '/auth/forgot-password', method: 'post', data, timeout: 30000 })
