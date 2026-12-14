import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/users/1'));
  const data = readJSON(res); // НОВАЯ СТРОКА: превращаем текст ответа в понятный объект

  check(res, {
    'код ответа 200': (r) => r.status === 200,
    'тело ответа не пустое': (r) => r.body?.length > 0,
    // НОВАЯ СТРОКА: проверяем логин пользователя в JSON
    'логин пользователя Bret': () => data?.username === 'Bret',
  });
  sleep(1);
}
