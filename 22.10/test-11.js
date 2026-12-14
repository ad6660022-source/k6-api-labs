import { endpoint, reqresHeaders } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 10,
  duration: '5s',
};

export default function () {
  const res = http.get(endpoint('https://reqres.in/api/users/23'), { headers: reqresHeaders(), responseCallback: http.expectedStatuses(404) });

  check(res, {
    '1. Статус 404 Not Found': (r) => r.status === 404,
    '2. Тело ответа пустое': (r) => r.body === '{}',
  });

  sleep(1);
}
