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
