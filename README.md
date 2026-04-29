# Redis Demo

A Node.js project demonstrating core Redis operations using the [`redis`](https://www.npmjs.com/package/redis) client library.

## Features

- Connect to a local Redis instance
- **String operations** — `SET` and `GET` key-value pairs
- **List operations** — `LPUSH`, `LRANGE`, `LLEN`, and `DEL`
- **Caching pattern** — Cache-aside implementation with TTL (expiry) using `EX`

## Prerequisites

- [Node.js](https://nodejs.org/) (v14+)
- A running Redis server on `127.0.0.1:6379`

  ```bash
  # Using Docker
  docker run -d -p 6379:6379 redis
  ```

## Installation

```bash
npm install
```

## Usage

```bash
node index.js
```

### What it does

1. Connects to Redis at `redis://127.0.0.1:6379`
2. Sets a string key `name` and reads it back
3. Pushes items to a `tasks` list, retrieves them, prints the length, then deletes the list
4. Demonstrates a **cache-aside** pattern via `getUser(userId)`:
   - Returns cached data on a cache hit
   - Fetches from the "database" on a cache miss and stores the result with a 60-second TTL

## Dependencies

| Package | Version |
|---------|---------|
| redis   | ^5.11.0 |
