// Problem 7: Best time to buy and sell stock

let prices = [7, 1, 5, 3, 6, 4];

const maxProfit = (prices) => {
  let min = 0;
  let max = 0;
  for (let i = 0; i < prices.length; i++) {
    if (prices[i] - prices[min] > max) {
      max = prices[i] - prices[min];
    } else if (prices[i] < prices[min]) {
      min = i;
    }
  }

  return max;
};

console.log(maxProfit(prices)); // 5
