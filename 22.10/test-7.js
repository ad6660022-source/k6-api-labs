import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 5,
  duration: '5s',
};

export default function () {
  const payload = JSON.stringify({
    id: 1,
    title: 'Обновленный заголовок',
    body: 'Новый текст поста',
    userId: 1,
  });

  const res = http.put(endpoint('https://jsonplaceholder.typicode.com/posts/1'), payload, {
    headers: { 'Content-Type': 'application/json' },
  });

  const data = readJSON(res);

  check(res, {
    '1. Статус 200 OK при PUT': (r) => r.status === 200,
    '2. Заголовок успешно обновлен': () => data && data.title === 'Обновленный заголовок',
    '3. id записи сохранился (1)': () => data && data.id === 1,
  });

  sleep(1);
}
