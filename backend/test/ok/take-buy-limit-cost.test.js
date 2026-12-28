import { make } from '../../functions/make.js'
import { take } from '../../functions/take.js'
import { orders } from '../../orders.js'
import { addTrader } from '../../traders.js'

const maker = addTrader()
const taker = addTrader()
maker.deposit('USDT', 500)
taker.deposit('BTC', 5)

make(maker.id, 'buy', 1, 120, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 150, ['BTC', 'USDT'])
make(maker.id, 'buy', 1, 180, ['BTC', 'USDT'])

take(taker.id, 'buy', 'BTC/USDT', Infinity, 300)
console.log(maker.wallet.getPocketBySymbol('USDT').available === 50)
// 50 потому что зафризили при создании ордера
console.log(maker.wallet.getPocketBySymbol('USDT'))
console.log(maker.wallet.getPocketBySymbol('BTC').available === 2)

console.log(orders.getByCaption('BTC/USDT')[0].volume === 0)
console.log(orders.getByCaption('BTC/USDT')[1].volume === 0)
console.log(orders.getByCaption('BTC/USDT')[2].volume === 1)

console.log(taker.wallet.getPocketBySymbol('BTC').available === 3)
console.log(taker.wallet.getPocketBySymbol('USDT').available === 270)
