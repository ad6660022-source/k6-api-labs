// Перенаправление на локальный учебный сервер включается только через LOCAL_API.
export function endpoint(url) {
  return __ENV.LOCAL_API ? 'http://127.0.0.1:8765/' + url.slice('https://'.length) : url;
}

export function readJSON(response) {
  try {
    return response.json();
  } catch {
    return null;
  }
}

export function reqresHeaders() {
  const key = __ENV.REQRES_API_KEY;
  return !__ENV.LOCAL_API && key ? { 'x-api-key': key } : {};
}
