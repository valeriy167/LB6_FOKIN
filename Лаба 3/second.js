const d = new Date('2025-09-01T12:34:56Z');
console.log(d.toISOString());
const fmt = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB'
});
console.log(fmt.format(12345.67));