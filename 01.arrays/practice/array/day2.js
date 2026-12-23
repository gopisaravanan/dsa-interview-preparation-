// two sum

const arr = [2, 5, 6, 3, 1];
const target = 7;

const twoSum = (arr, target) => {
  let map = new Map();
  for (let i = 0; i < arr.length; i++) {
    let complement = target - arr[i];

    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    map.set(arr[i], i);
  }

  return map;
};

console.log(twoSum(arr, target));
