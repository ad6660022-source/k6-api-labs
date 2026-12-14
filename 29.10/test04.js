import { endpoint } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  // НОВАЯ ССЫЛКА: запрашиваем профиль пользователя /users/1 вместо /posts/1
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/users/1'));
  check(res, {
    'код ответа 200': (r) => r.status === 200,
    'формат ответа json': (r) => r.headers['Content-Type']?.includes('application/json'),
    // НОВАЯ СТРОКА: длина текста ответа должна быть больше 0 символов
    'тело ответа не пустое': (r) => r.body?.length > 0,
  });
  sleep(1);
}
