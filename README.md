# Pukauth

Биометрическая аутентификация по звуку пука. Комедийный демо-сервис.

**Live (после деплоя):** https://pukauth.bimross.com

## Stack

- Next.js 16 (App Router, TypeScript, Tailwind v4)
- Web Audio API + [meyda](https://meyda.js.org/) — MFCC-фичи на клиенте
- `better-sqlite3` — хранение embedding'ов
- Single-container Docker image, k8s через стандартный BimRoss gitops-флоу

## Как работает

1. Браузер захватывает 3 секунды звука через `getUserMedia`
2. Сигнал разбивается на фреймы (512 sample, hop 256), для каждого считается 13-мерный MFCC через meyda
3. Усреднение по фреймам → 13-мерный embedding
4. Регистрация: embedding + username сохраняется в sqlite
5. Логин: новый embedding, косинусная близость ко всем сохранённым; если ≥ 0.7 — пускаем
6. Лидерборд: глобальный centroid, ранжирование по дистанции от него (уникальные пуки наверху)

## Что НЕ работает

Это не реальная биометрия. Один и тот же человек выдаёт сильно разные пуки, false reject rate высокий. Не используй для входа в банк.

## Dev

```sh
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```

## Deploy

`git tag v0.1.0 && git push --tags` → GitHub Actions build → Docker Hub `geeemoney/pukauth:0.1.0` → auto-PR в `BimRoss/rancher-admin` через `gitops-release.yml@v1`.

Первый раз нужно вручную внести манифесты из `deploy/rancher-admin/` в `BimRoss/rancher-admin` — см. `deploy/rancher-admin/README.md`.
