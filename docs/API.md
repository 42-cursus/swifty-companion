# 42 API Reference — Swifty Companion

Base: `https://api.intra.42.fr`

---

## OAuth2 Flow

### 1. Authorize

```
GET https://api.intra.42.fr/oauth/authorize?client_id=<UID>&redirect_uri=swifty-companion://oauth&response_type=code&scope=public%20projects
```

Redirects user to 42 login. On success, redirects back to `swiftycompanion://oauth?code=<AUTH_CODE>&state=<STATE>`.

### 2. Exchange code for token

```
POST https://api.intra.42.fr/oauth/token
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code
client_id=<UID>
client_secret=<SECRET>
code=<AUTH_CODE>
redirect_uri=swiftycompanion://oauth
```

Response:
```json
{
  "access_token": "abc...",
  "token_type": "bearer",
  "expires_in": 7200,
  "scope": "public projects",
  "created_at": 1443451918
}
```

### 3. Use token

```
GET https://api.intra.42.fr/v2/users/maplepy
Authorization: Bearer <access_token>
```

### 4. Check token info

```
GET https://api.intra.42.fr/oauth/token/info
Authorization: Bearer <access_token>
```

Response:
```json
{
  "resource_owner_id": 74,
  "scopes": ["public"],
  "expires_in_seconds": 7174,
  "application": { "uid": "abc..." },
  "created_at": 1439460680
}
```

---

## User Profile (`GET /v2/users/:login`)

Takes login string or numeric ID. **One call gives everything.**

| Field | Path | Requirement |
|---|---|---|
| login | `login` | user detail ✓ |
| email | `email` | user detail ✓ |
| mobile | `phone` (or `"hidden"`) | user detail ✓ |
| level | `cursus_users[i].level` | level ✓ |
| location | `location` | user detail ✓ |
| wallet | `wallet` | user detail ✓ |
| evaluations | `correction_point` | user detail ✓ |
| profile pic | `image.link` or `image.versions.small` | profile picture ✓ |
| skills | `cursus_users[i].skills[j].name`, `.level` | skills (0-100 = %) ✓ |
| projects | `projects_users[k].project.name`, `.final_mark`, `.validated?` | projects ± failed ✓ |

### `cursus_users[]` shape

```json
{
  "cursus_id": 1,
  "level": 7.84,
  "grade": "Member",
  "skills": [
    { "id": 1, "name": "Algorithms & AI", "level": 8.35 },
    { "id": 4, "name": "Rigor", "level": 11.62 }
  ],
  "cursus": { "id": 1, "name": "42", "slug": "42" }
}
```

### `projects_users[]` shape

```json
{
  "id": 123,
  "occurrence": 0,
  "final_mark": 100,
  "status": "finished",
  "validated?": true,
  "project": { "id": 21, "name": "libft", "slug": "libft" },
  "cursus_ids": [1]
}
```

- `validated?` = `true` (passed), `false` (failed), `null` (in progress)
- `status` = `"in_progress"`, `"finished"`, `"searching_a_group"`, `"creating_group"`
- Failed projects have `validated?` = `false` and some `final_mark`

---

## Filtering Projects

```
GET /v2/users/:user_id/projects_users?filter[cursus]=1&page[size]=100
```

Use if `projects_users` from user endpoint is paginated/truncated.

---

## Errors

| Code | Meaning | Handle |
|---|---|---|
| 401 | Token expired / invalid | Re-auth or refresh |
| 403 | Insufficient scope | Wrong scopes on app registration |
| 404 | Login not found | Show "login not found" |
| 422 | Bad request | Malformed params |
| 429 / 2 req/s burst | Rate limited | Back off |
| Network error | No connection | Show "network error" |

---

## Rate Limits

- **2 requests/second** burst
- **1200 requests/hour** hard cap
- `X-Page`, `X-Per-Page`, `X-Total` headers for pagination
- Max page size = 100
