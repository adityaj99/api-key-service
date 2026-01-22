# 🛡️ API Key & Rate Limiting Service

A backend service that generates secure API keys, authenticates requests using middleware, and enforces per-key rate limiting with Redis.

Built with **Node.js, Express, TypeScript, MongoDB, and Redis Cloud**.

---

## 🚀 Features

- Secure API key generation (returned once)
- Hashed API keys stored in MongoDB
- Middleware-based API key authentication
- Redis-based rate limiting using TTL
- Automatic request limit reset
- API key revocation
- Usage tracking and last access time
- Centralized error handling

---

## 📡 API Endpoints

### Create API Key

**POST** `/api/keys`

```json
{
  "name": "My App",
  "rateLimit": 100
}
```

### Access Protected API

**GET** `/api/data`

```bash
Header:
x-api-key: ak_live_xxxxx
```

### API Key Stats

**GET** `/api/keys/:id/stats`

### Revoke API Key

**PATCH** `/api/keys/:id/revoke`

---

## 🧠 How It Works

Requests are authenticated via API key middleware, rate-limited using Redis atomic counters with TTL, and processed only if within allowed limits. Usage metrics are stored in MongoDB.

---

## 🧰 Tech Stack

- Node.js
- Express
- TypeScript
- MongoDB
- Redis Cloud
