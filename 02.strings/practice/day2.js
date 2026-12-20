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

// lengthOfLongestSubstring

const lengthOfLongestSubstring = (str) => {
  let set = new Set();
  let left = 0;
  let max = 0;

  for (let right = 0; right < str.length; right++) {
    while (set.has(str[right])) {
      set.delete(str[left]);
      left++;
    }

    set.add(str[right], right);
    max = Math.max(max, right - left + 1);
  }

  return max;
};

console.log(lengthOfLongestSubstring('abcabcbb')); // 3

// reverse words

const str = 'the sky is blue';

const reverseWors = (str) => {
  let text = str.split(' ');
  let p1 = 0;
  let p2 = text.length - 1;
  let temp;

  while (p1 < p2) {
    temp = text[p1];
    text[p1] = text[p2];
    text[p2] = temp;

    p1++;
    p2--;
  }

  return text.join(' ');
};

console.log(reverseWors(str));
