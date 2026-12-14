import { endpoint } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '6s',
  thresholds: {
    checks: ['rate==1'],
    // Поскольку эндпоинт ждет 1 сек, порог p(95) ставим 2500мс
    http_req_duration: ['p(95)<2500'],
  },
};

export default function () {
  const res = http.get(endpoint('https://httpbin.org/delay/1'));

  check(res, {
    '1. Статус 200 OK': (r) => r.status === 200,
    '2. Ответ занял не менее 950 мс': (r) => r.timings.duration >= 950,
  });

  sleep(1);
}
