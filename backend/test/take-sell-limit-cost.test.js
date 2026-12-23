import { make } from '../functions/make.js'
import { take } from '../functions/take.js'
import { orders } from '../orders.js'
import { addTrader } from '../traders.js'

const maker = addTrader()
const taker = addTrader()

maker.deposit('USDT', 1000)
taker.deposit('BTC', 5)

make(maker.id, 'buy', 1, 150, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 150, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 150, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 120, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 130, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 110, ['BTC', 'USDT'])

take(taker.id, 'sell', 'BTC/USDT', Infinity, 300)

console.log(maker.wallet.getPocketBySymbol('BTC').available === 2)
console.log(maker.wallet.getPocketBySymbol('USDT').available === 550)

console.log(orders.getByCaption('BTC/USDT')[0].volume === 0)
console.log(orders.getByCaption('BTC/USDT')[1].volume === 0)
console.log(orders.getByCaption('BTC/USDT')[2].volume === 1)
console.log(orders.getByCaption('BTC/USDT')[3].volume === 1)
console.log(orders.getByCaption('BTC/USDT')[4].volume === 1)
console.log(orders.getByCaption('BTC/USDT')[5].volume === 1)

console.log(taker.wallet.getPocketBySymbol('BTC').available === 3)
console.log(taker.wallet.getPocketBySymbol('USDT').available === 450)
