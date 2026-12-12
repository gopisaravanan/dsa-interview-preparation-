// Problem 3: Find Duplicate Number

let nums = [1, 3, 4, 2, 2];

const findDuplicateNumber = (nums) => {
  let map = new Map();
};
console.log(findDuplicateNumber(nums));

// optimized approch

// Problem 3: Find Duplicate Number

let nums = [1, 3, 4, 2, 2];

const findDuplicateNumber = (nums) => {
  let map = new Map();

  for (let i = 0; i < nums.length; i++) {
    if (map.has(nums[i])) {
      return nums[i];
    }

    map.set(nums[i], i);
  }

  return null;
};
console.log(findDuplicateNumber(nums));
