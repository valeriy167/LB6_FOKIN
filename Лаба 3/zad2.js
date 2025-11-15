function validateNumberArray(arr) {
  if (!Array.isArray(arr)) {
    throw new Error('Аргумент должен быть массивом');
  }
  if (arr.length === 0) {
    throw new Error('Массив не должен быть пустым');
  }
  for (const item of arr) {
    if (typeof item !== 'number' || isNaN(item)) {
      throw new Error(`Некорректный элемент в массиве: ${item}. Все элементы должны быть числами.`);
    }
  }
}

function min(arr) {
  validateNumberArray(arr);
  return Math.min(...arr);
}

function max(arr) {
  validateNumberArray(arr);
  return Math.max(...arr);
}

function sort(order, arr) {
  validateNumberArray(arr);
  if (typeof order !== 'boolean') {
    throw new Error('Параметр order должен быть булевым значением (true/false)');
  }
  const sorted = [...arr];
  return sorted.sort((a, b) => order ? a - b : b - a);
}

function find(value, arr) {
  validateNumberArray(arr);
  if (typeof value !== 'number' || isNaN(value)) {
    throw new Error('Искомое значение должно быть числом');
  }
  return arr.includes(value);
}

function replicaRemove(arr) {
  validateNumberArray(arr);
  return [...new Set(arr)];
}

const numbers = [3, 1, 4, 1, 5, 9, 2];

console.log(min(numbers));
console.log(max(numbers));
console.log(sort(true, numbers));
console.log(sort(false, numbers));
console.log(find(4,numbers));
console.log(find(10,numbers));
console.log(replicaRemove(numbers)); 