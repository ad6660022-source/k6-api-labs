import { endpoint } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  // НОВАЯ ДЕТАЛЬ: передаем свои заголовки запроса вторым параметром
  const params = {
    headers: {
      'Accept': 'application/json',
    },
  };

  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/posts/1'), params);

  check(res, {
    'код ответа 200': (r) => r.status === 200,
    'сервер понял заголовок и ответил json': (r) => r.headers['Content-Type']?.includes('application/json'),
  });
  sleep(1);
}
