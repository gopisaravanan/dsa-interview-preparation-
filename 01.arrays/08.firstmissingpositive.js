// first missing positive

var firstMissingPositive = function (nums) {
  let set = new Set(nums);
  let num = 1;

  while (set.has(num)) {
    num++;
  }

  return num;
};
