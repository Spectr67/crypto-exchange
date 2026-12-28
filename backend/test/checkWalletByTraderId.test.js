import { getTradersAll, addTrader, checkWalletByTraderId } from '../traders.js'

const symbols = ['BTC', 'USDT']
addTrader()
const trader = getTradersAll()[0]
trader.deposit('USDT', 1000)
trader.deposit('BTC', 15)

const canSellSuccess = checkWalletByTraderId(trader.id, 'sell', 15, 50, symbols)
console.log(canSellSuccess === true)

const canSellFail = checkWalletByTraderId(trader.id, 'sell', 16, 50, symbols)
console.log(canSellFail === false)

const canBuySuccess = checkWalletByTraderId(trader.id, 'buy', 1, 900, symbols)
console.log(canBuySuccess === true)

const canBuyFail = checkWalletByTraderId(trader.id, 'buy', 1, 1001, symbols)
console.log(canBuyFail === false)

const invalidTrader = checkWalletByTraderId('non_id', 'buy', 1, 100, symbols)
console.log(invalidTrader === false)

const invalidSide = checkWalletByTraderId(trader.id, 'hold', 1, 100, symbols)
console.log(invalidSide === false)
