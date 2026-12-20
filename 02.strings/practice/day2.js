// reverse string

const reverseStr = (str) => {
  let char = str.split('');
  let p1 = 0;
  let p2 = char.length - 1;
  let temp;

  while (p1 < p2) {
    temp = char[p1];
    char[p1] = char[p2];
    char[p2] = temp;

    p1++;
    p2--;
  }
  return char.join('');
};

console.log(reverseStr('hello'));

// is palindrome

const str = 'madam';

const isPalindrome = (str) => {
  let char = str.split('');
  let p1 = 0;
  let p2 = char.length - 1;

  while (p1 < p2) {
    console.log(char[p1]);
    if (char[p1] !== char[p2]) {
      return false;
    }

    p1++;
    p2--;
  }

  return true;
};

console.log(isPalindrome(str));

// first non repeating char

const str = 'leetcode';

const nonRepeating = (str) => {
  let map = new Map();

  for (let char of str) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  for (let char of str) {
    if (map.get(char) === 1) {
      return char;
    }
  }
  return null;
};

console.log(nonRepeating(str));
