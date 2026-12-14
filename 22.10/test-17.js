import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 10,
  duration: '5s',
};

export default function () {
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/comments?postId=1'));
  const data = readJSON(res);
  check(res, {
    '200 OK': () => res.status === 200,
    'Массив': () => Array.isArray(data),
    'Пять комментариев': () => data?.length === 5,
    'К посту №1': () => Array.isArray(data) && data.every(c => c.postId === 1),
  });
  sleep(1);
}
