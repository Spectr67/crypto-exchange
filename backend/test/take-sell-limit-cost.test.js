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

make(maker.id, 'buy', 1, 150, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 150, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 150, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 120, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 130, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 110, ['BTC', 'USDT'])

console.log(maker)

console.log(taker)

console.log('Количество ордеров:', orders.getByCaption('BTC/USDT').length)

take(taker.id, 'sell', ['BTC', 'USDT'], Infinity, 300)
console.log(maker)

console.log(taker)

console.log('ОСТАВШИЕСЯ ОРДЕРА BTC/USDT')

orders.getByCaption('BTC/USDT').forEach(order => {
  console.log('side:', order.side)
  console.log('volume:', order.volume)
  console.log('price:', order.price)
})
