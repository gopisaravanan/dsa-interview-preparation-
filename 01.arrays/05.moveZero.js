// Problem 5: Move zeros

let nums = [0, 1, 0, 3, 12];

const moveZeros = (nums) => {
  let x = 0;
  let temp = 0;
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

console.log(moveZeros(nums));
