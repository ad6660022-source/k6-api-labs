import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 10,
  duration: '5s',
};

export default function () {
  const payload = JSON.stringify({
    title: 'Тестирование производительности k6',
    body: 'Студенты ДГТУ запускают автотесты',
    userId: 1,
  });

  const res = http.post(endpoint('https://jsonplaceholder.typicode.com/posts'), payload, {
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
  });

  const body = readJSON(res);

  check(res, {
    '1. Статус 201 Created': (r) => r.status === 201,
    '2. Присвоен id 101': () => body && body.id === 101,
    '3. Заголовок совпадает': () => body && body.title.includes('Тестирование'),
  });

  sleep(1);
}
