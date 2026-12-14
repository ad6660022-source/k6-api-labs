import { endpoint } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  // НОВАЯ ССЫЛКА: несуществующий пост #999999 (негативный сценарий)
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/posts/999999'), { responseCallback: http.expectedStatuses(404) });

  check(res, {
    // НОВАЯ ПРОВЕРКА: сервер должен штатно отказать с кодом 404 Not Found
    'сервер вернул 404 Not Found': (r) => r.status === 404,
    'сервер не упал с 500 ошибкой': (r) => r.status !== 500,
    'ответ быстрее 1000 мс': (r) => r.timings.duration < 1000,
  });
  sleep(1);
}
