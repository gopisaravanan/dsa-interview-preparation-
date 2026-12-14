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
