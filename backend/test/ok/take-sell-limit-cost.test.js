import { make } from '../../functions/make.js'
import { take } from '../../functions/take.js'
import { orders } from '../../orders.js'
import { addTrader } from '../../traders.js'

// AAA testing

// arrange
const maker = addTrader()
const taker = addTrader()
maker.deposit('BTC', 5)
taker.deposit('USDT', 500)
make(maker.id, 'sell', 1, 120, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 150, ['BTC', 'USDT'])
make(maker.id, 'sell', 1, 180, ['BTC', 'USDT'])

// act
take(taker.id, 'sell', 'BTC/USDT', Infinity, 300)

// assert
console.log(maker.wallet.getPocketBySymbol('USDT').available === 270)
console.log(orders.getByCaption('BTC/USDT')[0].volume === 0)
console.log(orders.getByCaption('BTC/USDT')[1].volume === 0)
console.log(orders.getByCaption('BTC/USDT')[2].volume === 1)
console.log(taker.wallet.getPocketBySymbol('USDT').available === 230)
console.log(taker.wallet.getPocketBySymbol('BTC').available === 2)
