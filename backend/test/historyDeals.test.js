import {
  addHistoryDeal,
  getHistoryDealById,
  getHistoryDeals,
} from '../historyDeals.js'

// проверяем, что при история сделок пустая в начале работы
const historyDeals = getHistoryDeals()
console.log(historyDeals.length === 0)

// проверяем, что при НЕправильном orderId сделка НЕ добавляется в историю
const historyDealId = addHistoryDeal(1, 2, 3)
console.log(historyDeals.length === 0)

//? проверяем, что при правильном orderId сделка добавляется в историю

// проверяем, что при правильном orderId и правильном takerId сделка добавляется в историю

// проверяем, что historyDeal.getCaption() работает корректно

// проверяем, что historyDeal.getMakerId() работает корректно

// проверяем, что historyDeal.getPrice() работает корректно

// проверяем, что historyDeal.getCost() работает корректно

// проверяем, что historyDeal.getSide() работает корректно

//

//

// getHistoryDealById(historyDealId).getPrice()
