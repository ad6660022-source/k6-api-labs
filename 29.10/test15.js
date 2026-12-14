import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  // ССЫЛКА 1: запрашиваем статью
  const resPost = http.get(endpoint('https://jsonplaceholder.typicode.com/posts/1'));
  // ССЫЛКА 2: по другой ссылке запрашиваем профиль автора
  const resUser = http.get(endpoint('https://jsonplaceholder.typicode.com/users/1'));
  const userData = readJSON(resUser);

  check(resPost, {
    'статья: статус 200': (r) => r.status === 200,
    'статья: заголовок application/json': (r) => r.headers['Content-Type']?.includes('application/json'),
  });

  check(resUser, {
    'автор: статус 200': (r) => r.status === 200,
    // Проверяем наличие значка @ в адресе электронной почты
    'автор: email содержит @': () => userData?.email && userData?.email.includes('@'),
  });

  sleep(1);
}
