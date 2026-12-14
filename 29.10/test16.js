import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  // САМОСТОЯТЕЛЬНО: запрос задачи Todo №2 (на базе Тестов 1, 2, 6)
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/todos/2'));
  const data = readJSON(res);

  check(res, {
    'код ответа 200': (r) => r.status === 200,
    'тело ответа не пустое': (r) => r.body?.length > 0,
    'id задачи равен 2': () => data?.id === 2,
    'задача не выполнена (completed false)': () => data?.completed === false,
  });

  sleep(1);
}
