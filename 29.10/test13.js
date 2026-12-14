import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  // НОВАЯ ССЫЛКА: запрашиваем список всех постов (каталог)
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/posts'));
  const data = readJSON(res);

  check(res, {
    'код ответа 200': (r) => r.status === 200,
    // НОВАЯ СТРОКА: проверяем, что в ответе пришел массив (список)
    'вернулся массив': () => Array.isArray(data),
    // НОВАЯ СТРОКА: проверяем общее число статей в каталоге
    'в каталоге ровно 100 постов': () => data?.length === 100,
  });
  sleep(1);
}
