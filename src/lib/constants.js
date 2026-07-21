// COD-only store: orders begin at "Awaiting shipment" — there is no unpaid state.
export const ORDER_STATUS = [
  { type: 1, label: 'Awaiting shipment', english: 'Awaiting shipment' },
  { type: 2, label: 'In transit', english: 'In transit' },
  { type: 3, label: 'Delivered', english: 'Delivered' },
  { type: 4, label: 'Completed', english: 'Completed' },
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
