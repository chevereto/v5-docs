---
sidebarDepth: 3
---

# Authorization (API V5)

API V5 supports header authorization by passing the `X-API-Key` header with an API key.

```plain
X-API-Key: chv_key_here
```

API V5 also works with the browser session, which requires the CSRF token.

## API keys

- Users can generate API keys at `/settings/api`.

The access rules of each endpoint are listed in the [API reference](https://schwager.chevereto.com/latest/api.html).
