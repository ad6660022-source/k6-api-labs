import { endpoint } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6'; // НОВАЯ ДЕТАЛЬ: добавили sleep

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/posts/1'));
  check(res, {
    'код ответа 200': (r) => r.status === 200,
  });
  sleep(1); // НОВАЯ СТРОКА: бот ждет 1 секунду перед следующим запросом
}
