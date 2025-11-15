const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let products = [];
let cart = {};

function findProductByName(name) {
  return products.find(p => p.name === name);
}

function showMenu() {
  console.log('\n=== Консольный магазин ===');
  console.log('1. Добавить товар');
  console.log('2. Добавить товар в корзину');
  console.log('3. Удалить товар из корзины (по одному)');
  console.log('4. Конечная стоимость корзины');
  console.log('5. Показать корзину');
  console.log('0. Выйти');
  rl.question('Выберите действие: ', handleChoice);
}

function handleChoice(choice) {
  switch (choice.trim()) {
    case '1':
      addProduct();
      break;
    case '2':
      addToCart();
      break;
    case '3':
      removeFromCart();
      break;
    case '4':
      showTotal();
      break;
    case '5':
      showCart();
      break;
    case '0':
      console.log('До свидания!');
      rl.close();
      return;
    default:
      console.log('Неверный выбор. Попробуйте снова.');
      showMenu();
  }
}

function addProduct() {
  rl.question('Введите название товара: ', (name) => {
    if (!name.trim()) {
      console.log('Название не может быть пустым.');
      showMenu();
      return;
    }
    rl.question('Введите цену товара: ', (priceStr) => {
      const price = parseFloat(priceStr);
      if (isNaN(price) || price <= 0) {
        console.log('Цена должна быть положительным числом.');
        showMenu();
        return;
      }
      products.push({ name: name.trim(), price });
      console.log(`Товар "${name.trim()}" добавлен с ценой ${price} руб.`);
      showMenu();
    });
  });
}

function addToCart() {
  if (products.length === 0) {
    console.log('Каталог пуст. Сначала добавьте товары.');
    showMenu();
    return;
  }

  console.log('Доступные товары:');
  products.forEach((p, i) => console.log(`${i + 1}. ${p.name} — ${p.price} руб.`));

  rl.question('Введите название товара для добавления в корзину: ', (name) => {
    const product = findProductByName(name.trim());
    if (!product) {
      console.log('Товар не найден в каталоге.');
      showMenu();
      return;
    }
    const key = product.name;
    cart[key] = (cart[key] || 0) + 1;
    console.log(`Товар "${key}" добавлен в корзину.`);
    showMenu();
  });
}

function removeFromCart() {
  if (Object.keys(cart).length === 0) {
    console.log('Корзина пуста.');
    showMenu();
    return;
  }
  console.log('Товары в корзине:');
  let index = 1;
  const cartItems = Object.keys(cart);
  cartItems.forEach(item => {
    console.log(`${index}. ${item} (x${cart[item]})`);
    index++;
  });

  rl.question('Введите название товара для удаления (один экземпляр): ', (name) => {
    const key = name.trim();
    if (!cart[key]) {
      console.log('Такого товара нет в корзине.');
      showMenu();
      return;
    }
    cart[key] -= 1;
    if (cart[key] === 0) {
      delete cart[key];
    }
    console.log(`Один экземпляр "${key}" удалён из корзины.`);
    showMenu();
  });
}

function showTotal() {
  let total = 0;
  for (const itemName in cart) {
    const product = findProductByName(itemName);
    if (product) {
      total += product.price * cart[itemName];
    }
  }
  console.log(`Общая стоимость корзины: ${total.toFixed(2)} руб.`);
  showMenu();
}

function showCart() {
  if (Object.keys(cart).length === 0) {
    console.log('Корзина пуста.');
  } else {
    console.log('Содержимое корзины:');
    for (const name in cart) {
      const product = findProductByName(name);
      console.log(`- ${name}: ${cart[name]} шт × ${product.price} руб = ${cart[name] * product.price} руб`);
    }
  }
  showMenu();
}

console.log('Добро пожаловать в консольный магазин!');
showMenu();