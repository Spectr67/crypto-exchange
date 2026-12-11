import Pocket from './pocket.js'

export class Wallet {
  constructor() {
    this.pockets = []
    this.pocketsCounter = 0
    this.equivalentUSDT = 0
  }

  getPocketsAll() {
    //
  }

  getPocketsNotEmpty() {
    //
  }

  hasAvailableAmountBySymbol(symbol, amount) {
    const pocket = this.getPocketBySymbol(symbol)
    if (!pocket) return false
    return pocket.hasAvailableAmount(amount)
  }

  // private
  getPocketBySymbol(symbol) {
    return this.pockets.find(p => p.symbol === symbol)
  }

  addPocket(symbol) {
    if (this.getPocketBySymbol(symbol)) return false
    try {
      const pocket = new Pocket(symbol)
      this.pockets.push(pocket)
      return true
    } catch (e) {
      console.error(e.message)
      return false
    }
  }

  putDownBySymbol(symbol, incomeValue, isFreezed = false) {
    const pocket = this.getPocketBySymbol(symbol)
    if (!pocket) return false

    return pocket.putDown(incomeValue, isFreezed)
  }

  pickUpBySymbol(symbol, expenseValue, isFreezed = false) {
    const pocket = this.getPocketBySymbol(symbol)
    if (!pocket) return false

    return pocket.pickUp(expenseValue, isFreezed)
  }
}
