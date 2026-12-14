import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  // ФИНАЛЬНАЯ САМОСТОЯТЕЛЬНАЯ СБОРКА (на базе Тестов 1–15)
  // Синтез изученных ссылок, заголовков и условий без единой незнакомой строчки!
  const resPost = http.get(endpoint('https://jsonplaceholder.typicode.com/posts/3'));
  const postData = readJSON(resPost);

  const resUser = http.get(endpoint('https://jsonplaceholder.typicode.com/users/1'));
  const userData = readJSON(resUser);

  check(resPost, {
    'пост: код ответа 200': (r) => r.status === 200,
    'пост: заголовок application/json': (r) => r.headers['Content-Type']?.includes('application/json'),
    'пост: заголовок содержит буквы': () => /[a-zA-Z]/.test(postData?.title),
    'пост: длина текста статьи > 50 символов': () => postData?.body?.length > 50,
  });

  check(resUser, {
    'автор: код ответа 200': (r) => r.status === 200,
    'автор: логин пользователя Bret': () => userData?.username === 'Bret',
    'автор: время ответа < 1000 мс': (r) => r.timings.duration < 1000,
  });

  sleep(1);
}
