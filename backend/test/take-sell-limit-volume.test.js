import { make } from '../functions/make.js'
import { take } from '../functions/take.js'
import { orders } from '../orders.js'
import { addTrader } from '../traders.js'

const maker = addTrader()
const taker = addTrader()

maker.deposit('BTC', 10)
taker.deposit('USDT', 1000)

make(maker.id, 'sell', 2, 150, ['BTC', 'USDT'])

console.log(maker.wallet.pockets)
// console.log(taker.wallet.pockets)

console.log('Количество ордеров:', orders.getByCaption('BTC/USDT').length)

take(taker.id, 'sell', 'BTC/USDT', 2, Infinity)

console.log(maker.wallet.pockets)
// console.log(taker.wallet.pockets)

orders.getByCaption('BTC/USDT').forEach(order => {
  console.log('side:', order.side)
  console.log('volume:', order.volume)
  console.log('price:', order.price)
})
