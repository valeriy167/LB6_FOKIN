export const min = arr => Math.min(...arr);
export const max = arr => Math.max(...arr);
export const avg = arr => arr.reduce((a,b)=>a+b,0) / arr.length;
export function median(arr) {
 const a = [...arr].sort((x,y)=>x-y);
 const mid = Math.floor(a.length/2);
 return a.length % 2 ? a[mid] : (a[mid-1] + a[mid]) / 2;
}
// Тестируем в консоли
console.log(min([3,1,2]), max([3,1,2]), avg([3,1,2]), median([3,1,2,4]));