# Backend API Standards & Reference

## 1. Standard Error Response Envelope
```json
{
  "error": {
    "code": "ORDER_ALREADY_PAID",
    "message": "This order has already been paid and cannot be modified.",
    "details": [
      { "field": "orderId", "issue": "Order status is 'paid'" }
    ],
    "requestId": "req_01J9X7K2M4P8Q"
  }
}
```

## 2. HTTP Status Code Quick Map
- `200 OK` — Successful read, update, or action with response body.
- `201 Created` — Resource created; include `Location` header or created representation.
- `204 No Content` — Successful delete/update with empty body.
- `400 Bad Request` — Malformed JSON or syntactically invalid request.
- `401 Unauthorized` — Missing, expired, or invalid authentication credentials.
- `403 Forbidden` — Authenticated user lacks permission for this action/resource.
- `404 Not Found` — Resource does not exist (or intentionally hidden for tenant isolation).
- `409 Conflict` — State conflict (duplicate unique key, optimistic lock mismatch, invalid state transition).
- `422 Unprocessable Entity` — Well-formed JSON that fails domain/schema validation rules.
- `429 Too Many Requests` — Rate limit exceeded; include `Retry-After` header.
- `500 Internal Server Error` — Unhandled server bug; log full stack internally, return generic message + `requestId`.

## 3. Cursor Pagination Envelope
```json
{
  "data": [ /* items */ ],
  "pagination": {
    "nextCursor": "eyJpZCI6IjEyMyJ9",
    "hasMore": true
  }
}
```
- Fetch `limit + 1` rows in SQL to determine `hasMore` cleanly without running an expensive `COUNT(*)` query on every page.

## 4. Graceful Shutdown
On `SIGTERM` / `SIGINT`:
1. Stop accepting new HTTP connections.
2. Drain in-flight requests (with a bounded grace period, e.g., 15–30s).
3. Close database pools, Redis clients, and queue workers cleanly before exiting.
