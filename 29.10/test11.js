import { endpoint } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/users/1'));

  check(res, {
    'код ответа 200': (r) => r.status === 200,
    // НОВАЯ СТРОКА: время выполнения этого запроса меньше 1000 мс
    'ответ быстрее 1000 мс': (r) => r.timings.duration < 1000,
  });
  sleep(1);
}
