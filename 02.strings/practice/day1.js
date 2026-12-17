// reverse string

const reverseStr = (str) => {
  const chars = str.split('');
  let p1 = 0;
  let p2 = chars.length - 1;
  let temp;

  while (p1 < p2) {
    temp = chars[p1];
    p1 = chars[p2];
    p2 = temp;

    p1++;
    p2--;
  }
  return chars.join('');
};

console.log(reverseStr(str));

// reverse words

var reverseWords = function (s) {
  if (!s.trim()) {
    return '';
  }

  let chars = s.trim().split(/\s+/);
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
