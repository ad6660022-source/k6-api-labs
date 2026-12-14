import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/posts/1'));
  const data = readJSON(res);

  check(res, {
    'код ответа 200': (r) => r.status === 200,
    // НОВАЯ СТРОКА: регулярное выражение — есть ли буквы в заголовке
    'title содержит буквы': () => /[a-zA-Z]/.test(data?.title),
    // НОВАЯ СТРОКА: длина статьи должна быть не менее 50 знаков
    'длина текста статьи > 50 знаков': () => data?.body?.length > 50,
  });
  sleep(1);
}
