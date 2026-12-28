// const url = 'https://artur-stock.com/api/v0/pairs'
// const pairs = await fetch(url, traderId)

export async function apiGetPairsAll(traderId) {
  return [
    {
      id: 1,
      caption: 'BTC/USDT',
      lastPrice: 0,
      volume24h: 0,
      diff24h: 10,
    },
    {
      id: 2,
      caption: 'ETH/USDT',
      lastPrice: 0,
      volume24h: 0,
      diff24h: -10,
    },
    {
      id: 3,
      caption: 'LTC/USDT',
      lastPrice: 0,
      volume24h: 0,
      diff24h: 0,
    },
  ]
}
