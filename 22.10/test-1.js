import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 10,
  duration: '5s',
};

export default function () {
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/posts/1'));
  const data = readJSON(res);

  check(res, {
    '1. Статус 200 OK': (r) => r.status === 200,
    '2. Пост содержит title': () => data && typeof data.title === 'string',
    '3. userId является числом': () => data && typeof data.userId === 'number',
  });

  sleep(1);
}
