import { endpoint, readJSON, reqresHeaders } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 20,
  duration: '6s',
};

export default function () {
  const url = endpoint('https://reqres.in/api/users');
  const payload = JSON.stringify({
    name: 'Иван Смирнов',
    job: 'QA Automation Lead'
  });
  const params = {
    headers: { ...reqresHeaders(), 'Content-Type': 'application/json' },
  };

  const res = http.post(url, payload, params);
  const data = readJSON(res);

  check(res, {
    '1. Статус строго 201 Created': (r) => r.status === 201,
    '2. База данных сгенерировала id': () => data && data.id !== undefined,
    '3. Имя равно Иван Смирнов': () => data && data.name === 'Иван Смирнов',
    '4. Должность QA Automation Lead': () => data && data.job === 'QA Automation Lead',
    '5. Сервер вернул метку createdAt': () => data && data.createdAt !== undefined,
  });

  sleep(1);
}
