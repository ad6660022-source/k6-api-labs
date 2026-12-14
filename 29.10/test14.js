import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/posts'));
  const data = readJSON(res);

  check(res, {
    'код ответа 200': (r) => r.status === 200,
    // НОВАЯ СТРОКА: проверяем самый первый элемент по индексу 0
    'первый элемент имеет id 1': () => data?.[0]?.id === 1,
    // НОВАЯ СТРОКА: проверяем последний сотый элемент по индексу 99
    'сотый элемент имеет id 100': () => data?.[99]?.id === 100,
  });
  sleep(1);
}
