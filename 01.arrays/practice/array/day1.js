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
