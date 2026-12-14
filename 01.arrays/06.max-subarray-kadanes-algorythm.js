// Problem 6: Maximum Subarray Sum (Kadane's Algorithm).
// Problem 6: Maximum Subarray Sum (Kadane's Algorithm).

let nums = [5, 4, -10, -1, 7, 8];

const maxSubArray = (nums) => {
  let currentSum = nums[0];
  let maxSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(currentSum + nums[i], nums[i]);
    maxSum = Math.max(currentSum, maxSum);
  }

  return maxSum;
};

console.log(maxSubArray(nums));
