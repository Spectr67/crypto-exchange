import { randId } from './functions.js'
import { orders } from './orders.js'

const historyDeal = {
  takerId: 0,
  volume: 0,
  cost: 0,
  orderId: 0,
  date: Date.now(),
  // makerId: 0,
  // pairCaption: 'BTC/USDT',
  // side: 'sell',
  // price: 0,
}

const historyDeals = []

// historyDeals.getVolume24h(['BTC', 'USDT'])

// historyDeals.diff24h(['BTC', 'USDT'])

function createHistoryDeal(orderId, takerId, volume) {
  const order = orders.getById(orderId)
  if (!order) {
    console.log('ORDERNOTEXISTS')
    return null
  }
  return {
    id: randId(),
    date: Date.now(),
    orderId,
    takerId,
    volume,
    // getCost(), // computed
    getPrice() {
      const order = orders.getById(this.orderId)
      if (!order) return false
      return order.price
    },
  }
}

export function getLastPrice() {
  //
}

export function addHistoryDeal(orderId, takerId, volume) {
  const historyDeal = createHistoryDeal(orderId, takerId, volume)
  if (!historyDeal) {
    console.log('NONHISTORYDEAL')
    return false
  }
  historyDeals.push(historyDeal)
  return historyDeal.id
}

export function getHistoryDeals() {
  return historyDeals
  // return [...historyDeals].map(o => structuredClone(o))
}

export function getHistoryDealById(id) {
  return historyDeals.find(hd => hd.id === id)
  // return [...historyDeals].map(o => structuredClone(o))
}
