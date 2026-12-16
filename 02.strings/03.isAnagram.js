// isAnggram

const s = 'listen';
const t = 'silent';

const isAnagram = (s, t) => {
  const map = new Map();

  if (s.length !== t.length) {
    return false;
  }

  for (let char of s) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  for (let char of t) {
    if (!map.has(char) || map.get(char) === 0) {
      return false;
    }

    map.set(char, map.get(char) - 1);
  }

  return true;
};

console.log(isAnagram(s, t));
