import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 10,
  duration: '5s',
};

export default function () {
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/todos/1'));
  const data = readJSON(res);
  check(res, {
    '200 OK': () => res.status === 200,
    'Название задачи': () => typeof data?.title === 'string' && data.title.length > 0,
    'Признак выполнения': () => typeof data?.completed === 'boolean',
  });
  sleep(1);
}
