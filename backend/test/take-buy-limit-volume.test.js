import { make } from '../functions/make.js'
import { take } from '../functions/take.js'
import { orders } from '../orders.js'
import { addTrader } from '../traders.js'

const maker = addTrader()
const taker = addTrader()

maker.deposit('BTC', 10)
taker.deposit('USDT', 1000)

make(maker.id, 'sell', 2, 150, ['BTC', 'USDT'])
make(maker.id, 'sell', 2, 120, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 130, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 110, ['BTC', 'USDT'])

take(taker.id, 'buy', 'BTC/USDT', 3, Infinity)

console.log(maker.wallet.getPocketBySymbol('USDT').available === 390)
console.log(maker.wallet.getPocketBySymbol('BTC').available === 7)

console.log(orders.getByCaption('BTC/USDT')[0].volume === 0)
console.log(orders.getByCaption('BTC/USDT')[1].volume === 1)
console.log(orders.getByCaption('BTC/USDT')[2].volume === 1)
console.log(orders.getByCaption('BTC/USDT')[3].volume === 1)

console.log(taker.wallet.getPocketBySymbol('BTC').available === 3)
console.log(taker.wallet.getPocketBySymbol('USDT').available === 610)
