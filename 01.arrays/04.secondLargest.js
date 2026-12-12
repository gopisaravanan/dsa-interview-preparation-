// Problem 4: Second largest element

let nums = [10, 5, 20, 8, 20];

const secondLargset = (nums) => {
  let largest = -Infinity;
  let secondLargset = -Infinity;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > largest) {
      secondLargset = largest;
      largest = nums[i];
    } else if (nums[i] > secondLargset && nums[i] < largest) {
      secondLargset = nums[i];
    }
  }

  return secondLargset === -Infinity ? null : secondLargset;
};
console.log(secondLargset(nums));
