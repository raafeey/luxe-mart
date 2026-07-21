export const ORDER_STATUS = [
  { type: 0, label: '待付款', english: 'Unpaid' },
  { type: 1, label: '待发货', english: 'Awaiting shipment' },
  { type: 2, label: '待收货', english: 'In transit' },
  { type: 3, label: '待评价', english: 'Awaiting review' },
  { type: 4, label: '已完成', english: 'Completed' },
]

export const PAY_TYPES = {
  YUE: 'yue',
  INTEGRAL: 'integral',
  WECHAT: 'weixin',
}

export const COLLECT_TYPE = {
  COLLECT: 'collect',
  FOOT: 'foot',
}

export const PAGE_SIZE = 10
