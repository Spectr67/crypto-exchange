// const url = 'https://artur-stock.com/api/v0/deposit'
// const depositResult = await fetch(url, traderId)

export async function apiPostDeposit(traderId, coin, amount) {
  return {
    coin,
    amount,
    err: null,
  }
  return {
    coin,
    amount,
    err: 'deposit failure',
  }
}

// export async function postDeposit(coin, amount) {
//   const response = await fetch(`${API_URL}/deposit`, {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify({
//       coin,
//       amount,
//     }),
//   })

//   const data = await response.json()

//   if (!response.ok) {
//     throw new Error(data.message || 'Ошибка пополнения баланса')
//   }
//   return data
// }
