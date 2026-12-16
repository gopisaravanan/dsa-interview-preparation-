// isPalidrome

const str = 'madam';

const isPalidrome = (str) => {
  const cleanedStr = str.toLowerCase().split('');
  let p1 = 0;
  let p2 = cleanedStr.length - 1;

  while (p1 < p2) {
    if (cleanedStr[p1] !== cleanedStr[p2]) {
      return false;
    }

    p1++;
    p2--;
  }
  return true;
};

console.log(isPalidrome(str));
