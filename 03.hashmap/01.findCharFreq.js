// character frequency

const str = 'hello';

const findCharFreq = (str) => {
  const map = new Map();

  for (let char of str) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  return map;
};

console.log(findCharFreq(str));
