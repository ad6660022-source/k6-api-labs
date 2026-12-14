import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  // НОВАЯ ССЫЛКА С ФИЛЬТРОМ: запрашиваем комментарии только к посту №1
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/comments?postId=1'));
  const data = readJSON(res);

  check(res, {
    'код ответа 200': (r) => r.status === 200,
    // НОВАЯ СТРОКА: проверяем, что вернулся именно список (массив)
    'вернулся массив комментариев': () => Array.isArray(data),
    // НОВАЯ СТРОКА: проверяем точное число комментариев к статье
    'комментариев ровно 5': () => data?.length === 5,
  });
  sleep(1);
}
