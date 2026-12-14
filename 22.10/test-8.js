import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 10,
  duration: '5s',
};

export default function () {
  const payload = JSON.stringify({
    username: __ENV.LOCAL_API ? 'demo' : __ENV.DUMMY_USER,
    password: __ENV.LOCAL_API ? 'demo' : __ENV.DUMMY_PASSWORD,
    expiresInMins: 30,
  });

  const res = http.post(endpoint('https://dummyjson.com/auth/login'), payload, {
    headers: { 'Content-Type': 'application/json' },
  });

  const body = readJSON(res);

  check(res, {
    '1. Статус 200 OK': (r) => r.status === 200,
    '2. Токен accessToken присутствует': () => body && typeof body.accessToken === 'string' && body.accessToken.length > 20,
    '3. Сервер вернул email': () => body && typeof body.email === 'string',
  });

  sleep(1);
}
