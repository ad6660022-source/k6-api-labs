import { endpoint } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 10,
  duration: '5s',
};

export default function () {
  const res = http.del(endpoint('https://jsonplaceholder.typicode.com/posts/1'));

  check(res, {
    '1. Статус 200 OK при DELETE': (r) => r.status === 200 || r.status === 204,
    '2. Время ответа удаления < 600ms': (r) => r.timings.duration < 600,
  });

  sleep(1);
}
