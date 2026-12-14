import { endpoint, readJSON, reqresHeaders } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 10,
  duration: '6s',
};

export default function () {
  const res = http.get(endpoint('https://reqres.in/api/users?page=2'), { headers: reqresHeaders() });
  const body = readJSON(res);

  check(res, {
    '1. HTTP 200 OK': (r) => r.status === 200,
    '2. Текущая страница == 2': () => body && body.page === 2,
    '3. В массиве data 6 элементов': () => body && body.data && body.data.length === 6,
    '4. Общее число total == 12': () => body && body.total === 12,
  });

  sleep(1);
}
