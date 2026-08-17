# Task API

A small CRUD API that manages a to-do list. Built with **Node.js** and **Express**, with **Swagger UI** for interactive documentation. Data is kept in memory — no database, no files. Restart the server and the list resets to its three seed tasks.

## Quick start

You need **Node.js 14+** and **npm** installed.

```bash
npm install
npm start
```

The server starts on `http://localhost:3000`. Open `http://localhost:3000/docs` in your browser to see and try the API through Swagger UI.

## Endpoints

| Method | Path           | Purpose                          | Success | Errors                  |
| ------ | -------------- | -------------------------------- | ------- | ----------------------- |
| GET    | `/`            | API metadata                     | 200     | —                       |
| GET    | `/health`      | Health check                     | 200     | —                       |
| GET    | `/tasks`       | List all tasks                   | 200     | —                       |
| GET    | `/tasks/:id`   | Get a single task                | 200     | 404 unknown id          |
| POST   | `/tasks`       | Create a new task                | 201     | 400 missing/empty title |
| PUT    | `/tasks/:id`   | Update a task's title and/or done | 200     | 400 invalid, 404 unknown |
| DELETE | `/tasks/:id`   | Delete a task                    | 204     | 404 unknown id          |
| GET    | `/docs`        | Swagger UI (interactive docs)    | 200     | —                       |

### Task shape

```json
{
  "id": 1,
  "title": "Buy milk",
  "done": false
}
```

## Example: full CRUD cycle with curl

```bash
curl -i http://localhost:3000/
curl -i http://localhost:3000/health
curl -i http://localhost:3000/tasks
curl -i http://localhost:3000/tasks/1
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk"}'
curl -i -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"done":true}'
curl -i -X DELETE http://localhost:3000/tasks/1
curl -i http://localhost:3000/tasks/99
```

### Sample response

```
$ curl -i http://localhost:3000/tasks/1
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
...
{"id":1,"title":"Buy milk","done":false}
```

### Validation examples

```bash
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{}'
# 400 — Field 'title' is required and must be a non-empty string

curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":""}'
# 400 — same error
```

## Project layout

```
task-api/
├── server.js      # Express app: routes, validation, in-memory store
├── openapi.json   # OpenAPI 3.0 spec for Swagger UI
├── package.json   # Dependencies and start script
├── .gitignore     # node_modules, env files
└── README.md      # This file
```

## Notes

- **In-memory only.** The task list lives in a JS array. Stop the server and your added/updated/deleted tasks are gone — this is intentional, not a bug. Next step is a database.
- **No comments in code.** The code is kept lean and speaks for itself; the README is the documentation.
- **Swagger UI** is generated from `openapi.json` and served at `/docs`. Click "Try it out" on any endpoint to send a real request.
- **Health check** at `/health` is a real-world habit: load balancers, monitoring, and uptime checks use exactly this kind of endpoint.

## Requirements satisfied

- [x] One documented command to start the server (`npm start`)
- [x] Full CRUD on an in-memory list: `GET /tasks`, `GET /tasks/:id`, `POST /tasks`, `PUT /tasks/:id`, `DELETE /tasks/:id`
- [x] Correct status codes: 200 / 201 / 204 / 400 / 404
- [x] `POST` and `PUT` validate input (missing/empty `title` → 400, wrong `done` type → 400)
- [x] Swagger UI at `/docs` with the full CRUD cycle usable via "Try it out"
- [x] README with run instructions, endpoint table, sample curl output
