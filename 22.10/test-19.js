import { endpoint } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 10,
  duration: '5s',
};

export default function () {
  const res = http.del(endpoint('https://jsonplaceholder.typicode.com/todos/1'));
  check(res, {
    'Удаление': () => [200, 204].includes(res.status),
    'Быстрее секунды': () => res.timings.duration < 1000,
  });
  sleep(1);
}
