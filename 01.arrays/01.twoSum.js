// two sum

// Input:
// nums = [2, 7, 11, 15]
// target = 9

// Output:
// [0, 1]

let nums = [2, 7, 11, 15];
let target = 9;

const twoSum = (nums, target) => {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    let complement = target - nums[i];
    if (map.has(complement)) {
      console.log('hello');
      return [map.get(complement), i];
    }

    map.set(nums[i], i);
  }
};

console.log(twoSum(nums, target));
