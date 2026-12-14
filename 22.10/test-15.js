import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 12,
  duration: '6s',
  thresholds: {
    checks: ['rate>0.99'], // 99% проверок успешны
  },
};

export default function () {
  const res = http.get(endpoint('https://dummyjson.com/products/search?q=phone'));
  const data = readJSON(res);

  check(res, {
    '1. Статус 200 OK': (r) => r.status === 200,
    '2. Возвращен массив products': () => data && Array.isArray(data.products),
    '3. Найдено хотя бы одно совпадение': () => data && data.products && data.products.length > 0,
    '4. Поле total > 0': () => data && data.total > 0,
  });

  sleep(1);
}
