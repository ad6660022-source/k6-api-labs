"""Запуск 20 сценариев на локальном API. Требуются Python 3, Node.js и k6."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import subprocess
import time
import re

root = Path(__file__).resolve().parent
output = root / 'results' / 'load'
output.mkdir(exist_ok=True, parents=True)


def run(case):
    script, vus = case
    cmd = ['k6', 'run', '--no-usage-report', '--quiet', '-e', 'LOCAL_API=1',
           '-u', str(vus), '-d', '10s']
    if script.stem == 'test01':
        cmd += ['--rps', '300']  # У первого сценария нет паузы между запросами.
    cmd.append(str(script.relative_to(root)))
    result = subprocess.run(cmd, cwd=root, capture_output=True, text=True, timeout=60)
    log = result.stdout
    (output / f'{script.stem}-{vus}.txt').write_text(log + result.stderr, encoding='utf8')
    result.check_returncode()

    def metric(pattern):
        return re.search(pattern, log, re.M)[1]

    row = [script.name, str(vus), metric(r'iterations\.+:\s+(\d+)'),
           metric(r'http_req_duration\.+:\s+avg=(\S+)'),
           metric(r'http_req_duration.*p\(95\)=(\S+)'),
           metric(r'checks_succeeded\.+:\s+(\S+)'),
           metric(r'http_req_failed\.+:\s+(\S+)')]
    print(*row, flush=True)
    return '| ' + ' | '.join(row) + ' |'


if __name__ == '__main__':
    server = subprocess.Popen(['node', 'local-api.mjs'], cwd=root)
    try:
        time.sleep(1)
        if server.poll() is not None:
            raise RuntimeError('Не удалось запустить локальный API')
        cases = [(script, vus) for vus in (10, 20, 100)
                 for script in sorted((root / '29.10').glob('test*.js'))]
        with ThreadPoolExecutor(5) as pool:
            rows = list(pool.map(run, cases))
        report = """# Нагрузочные тесты 29.10 и 05.11

По 10 секунд на каждом уровне. Пять сценариев выполняются одновременно на локальном сервере. В test01 нет паузы между запросами, поэтому его скорость ограничена 300 запросами в секунду. Измерения относятся к локальному стенду. Для повторения выполните `python3 load.py`.

| Сценарий | Пользователи | Итерации | Среднее время | p95 | Проверки | HTTP-ошибки |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
"""
        (root / 'reports' / 'load.md').write_text(report + '\n'.join(rows) + '\n', encoding='utf8')
    finally:
        server.terminate()
        server.wait()
