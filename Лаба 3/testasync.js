const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
async function demoAsync() {
 console.log('Начало');
 await delay(500);
 console.log('Прошло 500 мс');
}
demoAsync();
Promise.resolve(5)
 .then(x => x * 2)
 .then(x => console.log(x)) // 10
 .catch(err => console.error(err))
 .finally(() => console.log('Готово'));