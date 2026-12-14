import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  // САМОСТОЯТЕЛЬНО: фильтрация комментариев по параметру (на базе Тестов 7, 13, 14)
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/comments?postId=2'));
  const data = readJSON(res);

  check(res, {
    'код ответа 200': (r) => r.status === 200,
    'в ответе пришел массив': () => Array.isArray(data),
    'ровно 5 комментариев': () => data?.length === 5,
    'у первого комментария email содержит @': () => data?.[0]?.email && data?.[0]?.email.includes('@'),
  });

  sleep(1);
}
