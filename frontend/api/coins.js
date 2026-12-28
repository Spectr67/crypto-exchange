// const url = 'https://artur-stock.com/api/v0/coins'
// const coins = await fetch(url, traderId)

export async function apiGetCoinsAll(traderId) {
  return {
    USDT: 'Tether',
    BTC: 'Bitcoin',
    ETH: 'Ethereum',
    LTC: 'Litecoin',
  }
}
