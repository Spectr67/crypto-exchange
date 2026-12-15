import { make } from '../functions/make.js'
import { take } from '../functions/take.js'
import { orders } from '../orders.js'
import { addTrader } from '../traders.js'

const maker = addTrader()
const taker = addTrader()
maker.deposit('BTC', 10)
maker.deposit('USDT', 1000)

taker.deposit('BTC', 10)
taker.deposit('USDT', 1000)

console.log('MAKER ДО ОРДЕРОВ')
console.log(maker)

console.log('TAKER ДО ОРДЕРОВ')
console.log(taker)

make(maker.id, 'sell', 2, 150, ['BTC', 'USDT'])
make(maker.id, 'sell', 2, 120, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 130, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 110, ['BTC', 'USDT'])

console.log(maker)

console.log(taker)

take(taker.id, 'buy', ['BTC', 'USDT'], 3, Infinity)

console.log(maker)

console.log(taker)

console.log('ORDERS BTC/USDT')

orders.getByCaption('BTC/USDT').forEach(order => {
  console.log('side:', order.side)
  console.log('volume:', order.volume)
  console.log('price:', order.price)
  console.log('----------------')
})
