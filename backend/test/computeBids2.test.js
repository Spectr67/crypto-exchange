import { computeBids2 } from '../functions.js'
import { make } from '../functions/make.js'
import { orders } from '../orders.js'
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

console.log(orders.list)

make(trader.id, 'buy', 1, 100, ['BTC', 'USDT'])
make(trader.id, 'sell', 1, 200, ['ETH', 'USDT'])

console.log(computeBids2('BTC/USDT'))

make(trader.id, 'buy', 1, 100, ['BTC', 'USDT'])
make(trader2.id, 'buy', 2, 100, ['BTC', 'USDT'])

make(trader.id, 'sell', 1, 400, ['BTC', 'USDT'])
make(trader2.id, 'sell', 3, 400, ['BTC', 'USDT'])

console.log(computeBids2('BTC/USDT'))

make(trader.id, 'buy', 1, 300, ['BTC', 'USDT'])
make(trader.id, 'buy', 1, 100, ['BTC', 'USDT'])
make(trader.id, 'buy', 1, 200, ['BTC', 'USDT'])

console.log(computeBids2('BTC/USDT').buy)

make(trader.id, 'sell', 1, 100, ['BTC', 'USDT'])
make(trader.id, 'sell', 1, 300, ['BTC', 'USDT'])
make(trader.id, 'sell', 1, 200, ['BTC', 'USDT'])

console.log(computeBids2('BTC/USDT').sell)
make(trader.id, 'buy', 2, 100, ['BTC', 'USDT'])
make(trader.id, 'buy', 3, 100, ['BTC', 'USDT'])

console.log(computeBids2('BTC/USDT'))

make(trader.id, 'buy', 1, 100, ['BTC', 'USDT'])
make(trader.id, 'buy', 2, 200, ['ETH', 'USDT'])

console.log(computeBids2('BTC/USDT'))

console.log(computeBids2('ETH/USDT'))
