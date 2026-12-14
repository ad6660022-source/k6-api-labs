import { createServer } from 'node:http';
import { setTimeout as wait } from 'node:timers/promises';

// Учебные ответы для проверки сценариев без нагрузки на внешние ресурсы.
const posts = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1, title: 'Example post ' + (i + 1), userId: 1,
  body: 'A short article with enough text to check the length of the body.',
}));

createServer(async (req, res) => {
  function send(data, status = 200) {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=60' });
    res.end(JSON.stringify(data));
  }
  let raw = '';
  for await (const chunk of req) raw += chunk;
  let input;
  try { input = JSON.parse(raw || '{}'); } catch { return send({}, 400); }
  const route = req.method + ' ' + req.url.slice(1);
  const primary = route.replace('jsonplaceholder.typicode.com/', '');
  switch (primary) {
    case 'GET posts': return send(posts);
    case 'GET posts/1':
    case 'GET posts/2':
    case 'GET posts/3': return send(posts[Number(primary.at(-1)) - 1]);
    case 'GET users/1':
    case 'GET users/2': return send({ username: primary.endsWith('1') ? 'Bret' : 'Anton', email: 'user@example.org' });
    case 'GET todos/1':
    case 'GET todos/2': return send({ id: Number(primary.at(-1)), title: 'Write tests', completed: false });
    case 'GET comments?postId=1':
    case 'GET comments?postId=2':
      return send(Array.from({ length: 5 }, (_, i) => ({
        id: i + 1, postId: Number(primary.at(-1)), email: 'author@example.org',
      })));
    case 'POST posts': return send({ ...input, id: 101 }, 201);
    case 'POST todos': return send({ ...input, id: 201 }, 201);
    case 'PUT posts/1': return send(input);
    case 'DELETE todos/1':
    case 'DELETE posts/1': return send({});
    case 'GET reqres.in/api/users?page=2':
      return send({ page: 2, total: 12, data: Array.from({ length: 6 }, (_, i) => ({ id: i + 7 })) });
    case 'POST reqres.in/api/users':
      return send({ ...input, id: 13, createdAt: new Date().toISOString() }, 201);
    case 'POST reqres.in/api/login':
      return input.password ? send({}) : send({ error: 'Missing password' }, 400);
    case 'GET dummyjson.com/products/1': return send({ price: 99, stock: 3, category: 'phones' });
    case 'GET dummyjson.com/products/search?q=phone':
    case 'GET dummyjson.com/products/category/smartphones': return send({ products: [{ title: 'Phone' }], total: 1 });
    case 'POST dummyjson.com/auth/login':
      if (input.username !== 'demo' || input.password !== 'demo') return send({}, 400);
      return send({ accessToken: 'example-for-local-tests-only', email: 'demo@example.org' });
    case 'GET api.open-meteo.com/v1/forecast?latitude=47.23&longitude=39.72&current_weather=true':
      return send({ current_weather: { temperature: 15, windspeed: 3 } });
    case 'GET httpbin.org/headers':
      return send({ headers: { 'User-Agent': req.headers['user-agent'], 'X-Student-Group': req.headers['x-student-group'] } });
    case 'GET httpbin.org/delay/1': await wait(1000); return send({});
    case 'GET pokeapi.co/api/v2/pokemon/pikachu': return send({ name: 'pikachu', abilities: ['static'] });
    default: return send({}, 404);
  }
}).listen(8765, '127.0.0.1', () => console.log('Локальный API http://127.0.0.1:8765'));
