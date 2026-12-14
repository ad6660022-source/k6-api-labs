import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 10,
  duration: '6s',
  thresholds: {
    checks: ['rate==1'],
    http_req_duration: ['p(95)<450'], // 95% запросов быстрее 450мс
    http_req_failed: ['rate<0.01'],    // менее 1% ошибок
  },
};

export default function () {
  const res = http.get(endpoint('https://pokeapi.co/api/v2/pokemon/pikachu'));
  const data = readJSON(res);

  check(res, {
    '1. Статус 200 OK': (r) => r.status === 200,
    '2. Имя покемона pikachu': () => data && data.name === 'pikachu',
    '3. Есть массив способностей abilities': () => data && Array.isArray(data.abilities),
  });

  sleep(1);
}
