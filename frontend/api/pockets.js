// const url = 'https://artur-stock.com/api/v0/pockets'
// const pockets = await fetch(url, traderId)

export async function apiGetPocketsAll(traderId) {
  return [
    {
      id: '8f6af1b0',
      total: 0,
      freezed: 0,
      available: 0,
      symbol: 'USDT',
    },
    {
      id: '299bda21',
      total: 0,
      freezed: 0,
      available: 0,
      symbol: 'BTC',
    },
    {
      id: '30303d0c',
      total: 0,
      freezed: 0,
      available: 9,
      symbol: 'ETH',
    },
  ]
}
