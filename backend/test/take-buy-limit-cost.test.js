import { make } from '../functions/make.js'
import { take } from '../functions/take.js'
import { orders } from '../orders.js'
import { addTrader } from '../traders.js'

const maker = addTrader()
const taker = addTrader()

maker.deposit('BTC', 10)
maker.deposit('ETH', 100)
maker.deposit('USDT', 10000)

taker.deposit('BTC', 10)
taker.deposit('ETH', 100)
taker.deposit('USDT', 10000)

console.log('MAKER:', maker)
console.log('TAKER:', taker)

make(maker.id, 'buy', 1, 100, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 100, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 100, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 100, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 100, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 1100, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 100, ['BTC', 'USDT'])

console.log('BUY ORDERS:', orders.getByCaption('BTC/USDT'))

console.log('Maker wallet:', maker.wallet.pockets)
console.log('Taker wallet:', taker.wallet.pockets)

take(taker.id, 'buy', ['BTC', 'USDT'], Infinity, 1000)

console.log('MAKER AFTER TAKE:', maker)
console.log('TAKER AFTER TAKE:', taker)

// console.log('BUY ORDERS AFTER TAKE:', orders.getByCaption('BTC/USDT'))

// orders.getByCaption('BTC/USDT').forEach(order => {
//   console.log('side:', order.side)
//   console.log('volume:', order.volume)
//   console.log('price:', order.price)
//   console.log('cost:', order.cost)
// })
