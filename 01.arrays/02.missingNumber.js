// Problem 2: Find Missing Number

let nums = [0, 1, 2, 4, 5];

const findMissingNumber = (nums) => {
  let n = nums.length;
  let totalSum = (n * (n + 1)) / 2;
  let partialSum = 0;

  for (let i = 0; i < nums.length; i++) {
    partialSum = partialSum + nums[i];
  }

  return totalSum - partialSum;
};

console.log(findMissingNumber(nums));

// I calculate the expected sum using the mathematical formula n × (n + 1) / 2. Then I calculate the actual array sum using a loop. The difference between these two sums gives me the missing number. This takes O(n) time and O(1) extra space.
