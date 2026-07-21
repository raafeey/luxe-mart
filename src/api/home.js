import { request } from './client'

/** Aggregated homepage bundle: banner, menus, bastList, firstList, benefit, likeInfo, roll */
export const getHomeBundle = () => request({ url: '/index', method: 'get' })

export const getBanner = () => request({ url: '/index/banner', method: 'get' })
export const getMenus = () => request({ url: '/index/menus', method: 'get' })
export const getBastList = () => request({ url: '/index/bastList', method: 'get' })
export const getLike = () => request({ url: '/index/like', method: 'get' })
