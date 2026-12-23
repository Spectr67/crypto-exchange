import { make } from '../functions/make.js'
import { take } from '../functions/take.js'
import { orders } from '../orders.js'
import { addTrader } from '../traders.js'

const maker = addTrader()
const taker = addTrader()

maker.deposit('BTC', 10)
taker.deposit('USDT', 10000)

make(maker.id, 'sell', 1, 100, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 100, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 100, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 100, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 100, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 1100, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 100, ['BTC', 'USDT'])

take(taker.id, 'buy', 'BTC/USDT', Infinity, 1000)

console.log(maker.wallet.getPocketBySymbol('USDT').available === 500)
console.log(maker.wallet.getPocketBySymbol('BTC').available === 3)

console.log(orders.getByCaption('BTC/USDT')[0].volume === 0)
console.log(orders.getByCaption('BTC/USDT')[1].volume === 0)
console.log(orders.getByCaption('BTC/USDT')[2].volume === 0)
console.log(orders.getByCaption('BTC/USDT')[3].volume === 0)
console.log(orders.getByCaption('BTC/USDT')[4].volume === 0)
console.log(orders.getByCaption('BTC/USDT')[5].volume === 1)
console.log(orders.getByCaption('BTC/USDT')[6].volume === 1)

console.log(taker.wallet.getPocketBySymbol('BTC').available === 5)
console.log(taker.wallet.getPocketBySymbol('USDT').available === 9500)
