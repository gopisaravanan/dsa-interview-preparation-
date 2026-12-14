const str = 'hello';

// const reverseStr = (str) => {
//     let text = '';
//     for(let i = str.length - 1; i >= 0; i--){
//         text = text + str[i]
//     }
//     return text;

// }

// console.log(reverseStr(str))

const reverseStr = (str) => {
  let chars = str.split('');
  console.log(chars);
  let p1 = 0;
  let p2 = chars.length - 1;
  let temp;

  while (p1 < p2) {
    console.log('heyy');
    temp = chars[p1];
    chars[p1] = chars[p2];
    chars[p2] = temp;

    p1++;
    p2--;
  }
  return chars.join('');
};

console.log(reverseStr(str));
