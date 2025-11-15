const sumSquaresOfEvens = arr =>
 arr
 .map(n => n * n)
 .filter(n => n % 2 === 0)
 .reduce((acc, n) => acc + n, 0);
console.log(sumSquaresOfEvens([1,2,3,4,5])); // 20