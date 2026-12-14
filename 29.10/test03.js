import { endpoint } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/posts/1'));
  check(res, {
    'код ответа 200': (r) => r.status === 200,
    // НОВАЯ СТРОКА: проверяем заголовок ответа сервера
    'формат ответа json': (r) => r.headers['Content-Type']?.includes('application/json'),
  });
  sleep(1);
}
