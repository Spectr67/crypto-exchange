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
// console.log('Trader 1:', trader.wallet.pockets)
// console.log('Trader 2:', trader2.wallet.pockets)
// console.log('TEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEST')

make(trader.id, 'sell', 1, 400, ['BTC', 'USDT'])
make(trader.id, 'sell', 1, 300, ['BTC', 'USDT'])
make(trader.id, 'buy', 1, 100, ['BTC', 'USDT'])
make(trader.id, 'buy', 1, 200, ['BTC', 'USDT'])

make(trader.id, 'sell', 1, 400, ['ETH', 'USDT'])
make(trader.id, 'sell', 1, 300, ['ETH', 'USDT'])
make(trader.id, 'buy', 1, 100, ['ETH', 'USDT'])
make(trader.id, 'buy', 1, 200, ['ETH', 'USDT'])

make(trader2.id, 'sell', 1, 400, ['BTC', 'USDT'])
make(trader2.id, 'sell', 1, 300, ['BTC', 'USDT'])
make(trader2.id, 'buy', 1, 100, ['BTC', 'USDT'])
make(trader2.id, 'buy', 1, 200, ['BTC', 'USDT'])

make(trader2.id, 'sell', 1, 400, ['ETH', 'USDT'])
make(trader2.id, 'sell', 1, 300, ['ETH', 'USDT'])
make(trader2.id, 'buy', 1, 100, ['ETH', 'USDT'])
make(trader2.id, 'buy', 1, 200, ['ETH', 'USDT'])

// // console.log(orders.list)

console.log(orders.getByCaption('BTC/USDT'))
