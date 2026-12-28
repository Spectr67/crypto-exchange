import { getAllCoins } from '../../coins.js'
import { addTrader, getTradersAll } from '../../traders.js'

console.log(getAllCoins())

addTrader()

const trader = getTradersAll()[0]

console.log(trader.deposit() === false)
console.log(trader.deposit('XXX') === false)
console.log(trader.deposit('XXX', 9) === false)
console.log(trader.deposit('ETH', 9) === true)

console.log(trader.wallet.getPocketBySymbol('ETH').available === 9)

console.log(trader.wallet.pockets[0].available === 0)
console.log(trader.wallet.pockets[1].available === 0)
console.log(trader.wallet.pockets[2].available === 9)
