import { make } from '../../functions/make.js'
import { take } from '../../functions/take.js'
import { orders } from '../../orders.js'
import { addTrader } from '../../traders.js'

const maker = addTrader()
const taker = addTrader()

maker.deposit('BTC', 5)
taker.deposit('USDT', 100)

make(maker.id, 'sell', 1, 120, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 150, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 180, ['BTC', 'USDT'])

take(taker.id, 'sell', 'BTC/USDT', 2, Infinity)

console.log(maker.wallet.getPocketBySymbol('BTC').available === 2)
console.log(maker.wallet.getPocketBySymbol('USDT').available === 0)

console.log(orders.getByCaption('BTC/USDT')[0].volume === 1)
console.log(orders.getByCaption('BTC/USDT')[1].volume === 1)
console.log(orders.getByCaption('BTC/USDT')[2].volume === 1)

console.log(taker.wallet.getPocketBySymbol('BTC').available === 0)
console.log(taker.wallet.getPocketBySymbol('USDT').available === 100)
