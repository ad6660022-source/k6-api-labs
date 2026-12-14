import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = { thresholds: { checks: ['rate==1'] } };

export default function () {
  // НОВАЯ ССЫЛКА: запрашиваем список задач Todo
  const res = http.get(endpoint('https://jsonplaceholder.typicode.com/todos/1'));
  const data = readJSON(res);

  check(res, {
    'код ответа 200': (r) => r.status === 200,
    'id задачи равен 1': () => data?.id === 1,
    // НОВАЯ СТРОКА: проверка логического (булева) типа данных true/false
    'задача не выполнена (completed false)': () => data?.completed === false,
  });
  sleep(1);
}
