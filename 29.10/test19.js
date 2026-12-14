import { endpoint } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  // САМОСТОЯТЕЛЬНО: негативный тест несуществующего юзера (на базе Тестов 11, 12)
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/users/99999'), { responseCallback: http.expectedStatuses(404) });

  check(res, {
    'сервер вернул 404 Not Found': (r) => r.status === 404,
    'сервер не упал с 500 ошибкой': (r) => r.status !== 500,
    'время ответа быстрее 1000 мс': (r) => r.timings.duration < 1000,
  });

  sleep(1);
}
