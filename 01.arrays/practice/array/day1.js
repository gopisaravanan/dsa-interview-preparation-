// two sum

const nums = [2, 7, 6, 11, 15];
const target = 8;

const twoSum = (nums, target) => {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    let complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
};

console.log(twoSum(nums, target));

// find missing number

const nums = [0, 1, 2, 4, 5];

const findMissingNum = (nums) => {
  let n = nums.length;
  let totalSum = (n * (n + 1)) / 2;
  let partialSum = 0;

  for (let i = 0; i < nums.length; i++) {
    partialSum = partialSum + nums[i];
  }

  return totalSum - partialSum;
};

console.log(findMissingNum(nums));

// find duplicates

const nums = [1, 3, 4, 2, 2];

const findDuplicates = (nums) => {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    if (map.has(nums[i])) {
      return nums[i];
    }

    map.set(nums[i], i);
  }
};

console.log(findDuplicates(nums));

//  second largest

const nums = [10, 5, 20, 8, 20];

const findSecondLargest = (nums) => {
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > largest) {
      secondLargest = largest;
      largest = nums[i];
    } else if (nums[i] > secondLargest && nums[i] < largest) {
      secondLargest = nums[i];
    }
  }

  return secondLargest === -Infinity ? null : secondLargest;
};

console.log(findSecondLargest(nums));

// move zero

const nums = [0, 1, 0, 3, 12];

const moveZero = (nums) => {
  let x = 0;
  let temp;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      temp = nums[x];
      nums[x] = nums[i];
      nums[i] = temp;
      x++;
    }
  }
  return nums;
};

console.log(moveZero(nums));

// best time to buy and sell stock

const prices = [7, 1, 5, 3, 6, 4];

const maxProfit = (prices) => {
  let minIndex = 0;
  let maxProfit = 0;

  for (let i = 0; i < prices.length; i++) {
    if (prices[i] - prices[minIndex] > maxProfit) {
      maxProfit = prices[i] - prices[minIndex];
    } else if (prices[i] < prices[minIndex]) {
      minIndex = i;
    }
  }
  return maxProfit;
};
console.log(maxProfit(prices));

// kadenes algorithm - maximum subarray

const nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4];

const maxSubArray = (nums) => {
  let current = nums[0];
  let max = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(current + nums[i], nums[i]);
    max = Math.max(current, max);
  }

  return max;
};

console.log(maxSubArray(nums));
