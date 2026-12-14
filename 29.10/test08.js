import { endpoint } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/users/1'));

  check(res, {
    'код ответа 200': (r) => r.status === 200,
    'заголовок Content-Type': (r) => r.headers['Content-Type']?.includes('application/json'),
    // НОВАЯ СТРОКА: проверяем другой заголовок сервера — кэширование
    'сервер настроил Cache-Control': (r) => r.headers['Cache-Control'] && r.headers['Cache-Control'].includes('max-age'),
  });
  sleep(1);
}
