import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 10,
  duration: '5s',
};

export default function () {
  const res = http.post(endpoint('https://jsonplaceholder.typicode.com/todos'),
    JSON.stringify({ title: 'Сдать автотест k6', completed: false, userId: 1 }),
    { headers: { 'Content-Type': 'application/json' } });
  const data = readJSON(res);
  check(res, {
    '201 Created': () => res.status === 201,
    'Есть id': () => data?.id != null,
    'Заголовок совпадает': () => data?.title === 'Сдать автотест k6',
  });
  sleep(1);
}
