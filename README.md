# wrangler dev clobbers query strings that contain the request Host

## Repro

```bash
npm install
npm run dev
```

In another terminal:

```bash
curl -s -H "Host: development.test" \
  "http://localhost:8787/?echo=https%3A%2F%2Fdevelopment.test%2Fpath"
```

### Expected

```json
{
  "request_url": "http://production.test/?echo=https%3A%2F%2Fdevelopment.test%2Fpath",
  "echo_query_param": "https://development.test/path"
}
```

(`request.url` having its hostname swapped to `production.test` is fine, the
query string rewrite is unexpected)

### Actual

```json
{
  "request_url": "http://production.test/?echo=https%3A%2F%2Fproduction.test%2Fpath",
  "echo_query_param": "https://production.test/path"
}
```

The substring `development.test` inside the query parameter has been
silently rewritten to `production.test`.
