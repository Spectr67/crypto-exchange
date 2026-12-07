import { checkPositive, randId } from './functions.js'
import { checkWalletByTraderId, getTraderById } from './traders.js'

export class Order {
  constructor(traderId, side, volume, price, symbols) {
    this.id = randId()
    this.symbols = symbols
    this.caption = `${symbols[0]}/${symbols[1]}`
    this.side = side
    this.capacity = volume // read only
    this.volume = volume
    this.price = price
    this.cost = this.price * this.volume
    this.traderId = traderId
    this.isInvalid = false
    const isCorrectNumbers = checkPositive(price) && checkPositive(volume)
    const isTraderHasBalance = this.checkTraderWallet()
    if (isCorrectNumbers && isTraderHasBalance) {
      this.#freezeBalance()
    } else {
      if (!isCorrectNumbers) {
        console.log('ERRORDCRTNOPOS')
      }
      if (!isTraderHasBalance) {
        console.log('ERRORDCRTTRDNOBAL')
      }
      this.isInvalid = true
      this.capacity = 0
      this.volume = 0
      this.price = 0
      this.cost = 0
    }
  }

  checkTraderWallet() {
    const { traderId, side, volume, price, symbols } = this
    return checkWalletByTraderId(traderId, side, volume, price, symbols)
  }

  #freezeBalance() {
    const trader = getTraderById(this.traderId)
    if (!trader) return false

    let symbol
    let amount

    if (this.side === 'sell') {
      symbol = this.symbols[0]
      amount = this.volume
    }

    if (this.side === 'buy') {
      symbol = this.symbols[1]
      amount = this.cost
    }

    const pocket = trader.wallet.getPocketBySymbol(symbol)

    if (!pocket || pocket.available < amount) return false

    pocket.available -= amount
    pocket.freezed += amount

    return true
  }

  #unfreezeBalance() {
    const trader = getTraderById(this.traderId)
    if (!trader) return false

    let symbol
    let amount

    if (this.side === 'sell') {
      symbol = this.symbols[0]
      amount = this.volume
    }

    if (this.side === 'buy') {
      symbol = this.symbols[1]
      amount = this.cost
    }

    const pocket = trader.wallet.getPocketBySymbol(symbol)

    if (!pocket || pocket.freezed < amount) return false

    pocket.freezed -= amount
    pocket.available += amount

    return true
  }

  cancel() {
    this.#unfreezeBalance()
  }

  get isFulfilled() {
    return this.volume === 0
  }
}
