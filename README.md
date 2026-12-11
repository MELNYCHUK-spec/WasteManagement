```mermaid
sequenceDiagram
    participant Sim as Симулятор
    participant API as Серверний API
    participant DB as PostgreSQL
    participant Web as Вебзастосунок
    participant OSRM as OSRM Route

    Sim->>API: POST /api/measurements
    API->>DB: Зберегти вимірювання й оновити стан контейнера
    DB-->>API: Дані оновленого контейнера
    API-->>Sim: HTTP 201

    Web->>API: GET /api/containers
    API->>DB: Отримати стан контейнерів
    DB-->>API: Координати, заповненість і статуси
    API-->>Web: Перелік контейнерів

    Note over Web: Водій запускає побудову маршруту
    Web->>Web: Відібрати й упорядкувати зупинки
    Web->>OSRM: Координати водія та впорядкованих зупинок
    OSRM-->>Web: Геометрія, довжина та розрахункова тривалість
    Web->>Web: Відобразити маршрут на карті
```

## LocalTunnel

Set `LOCALTUNNEL_SUBDOMAIN` in `.env` to request a specific subdomain. Run `docker compose logs -f localtunnel` to see the assigned public URL. Anyone with the URL can view the dashboard and read its data.
