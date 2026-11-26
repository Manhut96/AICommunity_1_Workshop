import { quote } from './src/checkout.js';
import { describeQuote } from './src/report.js';

const argument = process.argv[2] ?? '3';
if (!/^\d+$/.test(argument)) {
  console.error('Podaj liczbę wcześniejszych zamówień klienta jako liczbę całkowitą, np. node demo.js 2');
  process.exit(1);
}
const customer = { completedOrders: Number(argument) };
const basket = [{ productId: 'runner', quantity: 2 }];
console.log(describeQuote(quote(basket, customer), customer));
