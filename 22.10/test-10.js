import { endpoint, readJSON, reqresHeaders } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 10,
  duration: '5s',
};

export default function () {
  const payload = JSON.stringify({ email: 'sydney@fife' }); // нет пароля!
  const res = http.post(endpoint('https://reqres.in/api/login'), payload, {
    responseCallback: http.expectedStatuses(400),
    headers: { ...reqresHeaders(), 'Content-Type': 'application/json' },
  });

  const data = readJSON(res);

  check(res, {
    '1. Статус строго 400 Bad Request': (r) => r.status === 400,
    '2. Сообщение ошибки Missing password': () => data && data.error === 'Missing password',
  });

  sleep(1);
}
