import { make } from '../functions/make.js'
import { Pair } from '../pair.js'
import { addTrader } from '../traders.js'

const trader = addTrader()
const trader2 = addTrader()
// console.log(trader)
// console.log(trader2)

trader.deposit('BTC', 10)
trader.deposit('ETH', 100)
trader.deposit('USDT', 10000)

trader2.deposit('BTC', 10)
trader2.deposit('ETH', 100)
trader2.deposit('USDT', 10000)

const pair = new Pair(['BTC', 'USDT'])

console.log(pair.getOrdersList())

make(trader.id, 'sell', 1, 2, ['BTC', 'USDT'])

make(trader.id, 'sell', 1, 2, ['ETH', 'USDT'])

const pair2 = new Pair(['ETH', 'USDT'])

console.log(pair.getOrdersList())

console.log(pair2.getOrdersList())

// console.log(pair.getBids())

// console.log(pair.getBids())
