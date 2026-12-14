import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 15,
  duration: '5s',
};

export default function () {
  const res = http.get(endpoint('https://dummyjson.com/products/1'));
  const body = readJSON(res);

  check(res, {
    '1. Статус 200': (r) => r.status === 200,
    '2. Цена товара > 0': () => body && body.price > 0,
    '3. Есть категория (string)': () => body && typeof body.category === 'string',
    '4. Товар в наличии (stock >= 0)': () => body && body.stock >= 0,
  });

  sleep(1);
}
