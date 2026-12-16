// first non repeating char

const str = 'leetcode';

const firstNonRepeating = (str) => {
  let map = {};

  for (let char of str) {
    map[char] = (map[char] || 0) + 1;
  }
  for (let char of str) {
    if (map[char] === 1) {
      return char;
    }
  }
  return null;
};

console.log(firstNonRepeating(str));
