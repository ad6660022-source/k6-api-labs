import { endpoint, readJSON } from '../api.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  thresholds: { checks: ['rate==1'] },
  vus: 8,
  duration: '5s',
};

export default function () {
  const url = endpoint('https://api.open-meteo.com/v1/forecast?latitude=47.23&longitude=39.72&current_weather=true');
  const res = http.get(url);
  const json = readJSON(res);

  check(res, {
    '1. Статус 200 OK': (r) => r.status === 200,
    '2. Температура в пределах [-50, 50]': () => {
      const temp = json?.current_weather?.temperature;
      return temp !== undefined && temp >= -50 && temp <= 50;
    },
    '3. Скорость ветра >= 0': () => json?.current_weather?.windspeed >= 0,
  });

  sleep(1);
}
