import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 15,
  thresholds: {
    checks: ['rate==1'], http_req_duration: ['p(95)<800'],
  },
  duration: '5s',
};

export default function () {
  const res = http.get(endpoint('https://dummyjson.com/products/category/smartphones'));
  const data = readJSON(res);
  check(res, {
    '200 OK': () => res.status === 200,
    'Товары': () => Array.isArray(data?.products),
  });
  sleep(1);
}
