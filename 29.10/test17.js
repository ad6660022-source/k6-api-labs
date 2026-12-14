import { endpoint } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  // САМОСТОЯТЕЛЬНО: сверка заголовков на двух разных ссылках (на базе Тестов 3, 4, 8)
  const resPost = http.get(endpoint('https://jsonplaceholder.typicode.com/posts/2'));
  const resUser = http.get(endpoint('https://jsonplaceholder.typicode.com/users/2'));

  check(resPost, {
    'пост: статус 200': (r) => r.status === 200,
    'пост: заголовок application/json': (r) => r.headers['Content-Type']?.includes('application/json'),
  });

  check(resUser, {
    'пользователь: статус 200': (r) => r.status === 200,
    'пользователь: заголовок Cache-Control': (r) => r.headers['Cache-Control'] && r.headers['Cache-Control'].includes('max-age'),
  });

  sleep(1);
}
