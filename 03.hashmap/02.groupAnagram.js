// groupAnagrams

const groupAnagrams = (arr) => {
  const map = new Map();

  for (let word of arr) {
    const key = word.split('').sort().join('');

    if (map.has(key)) {
      map.get(key).push(word);
    } else {
      map.set(key, [word]);
    }
  }
  return Array.from(map.values());
};

console.log(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']));
