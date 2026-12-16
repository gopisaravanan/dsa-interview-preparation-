// reverse words

const str = 'the sky is blue';

const reverseWords = (str) => {
  let chars = str.trim().split(' ');
  let p1 = 0;
  let p2 = chars.length - 1;
  let temp;

  while (p1 < p2) {
    temp = chars[p1];
    chars[p1] = chars[p2];
    chars[p2] = temp;

    p1++;
    p2--;
  }

  return chars.join(' ');
};

console.log(reverseWords(str));
