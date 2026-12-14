import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 5,
  duration: '5s',
};

export default function () {
  const params = {
    headers: {
      'X-Student-Group': 'DSTU-QA-2026',
      'User-Agent': 'k6-Automated-Student-Runner/1.0',
    },
  };

  const res = http.get(endpoint('https://httpbin.org/headers'), params);
  const data = readJSON(res);

  check(res, {
    '1. Статус 200 OK': (r) => r.status === 200,
    '2. Заголовок X-Student-Group сохранен': () => data && data.headers['X-Student-Group'] === 'DSTU-QA-2026',
    '3. User-Agent соответствует k6': () => data && data.headers['User-Agent'].includes('k6-Automated'),
  });

  sleep(1);
}
