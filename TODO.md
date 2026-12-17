# TODO

- [x] Повернути та налаштувати перевірку підписки на Twitter (X) акаунт `@reijjb` через банер-гейт (`src/components/FollowGateModal.tsx`):
  - Підключено `<FollowGateModal />` у `src/App.tsx`.
  - Піднято FastAPI + SQLite бекенд (`server/app.py`, `server/subscribers.db`) із таблицею `subscribers`, перевіркою `@username` (`POST /api/access/verify`, `GET /api/access/status`) та керуванням доступом (`GET /api/subscribers`, `PATCH /api/subscribers/{handle}`).
