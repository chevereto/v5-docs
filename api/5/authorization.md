---
sidebarDepth: 3
---

# Authorization

API supports header authorization by passing the `X-API-Key` header with an API key.

```plain
X-API-Key: chv_key_here
```

API also works with the browser session, which requires the CSRF token.

## API keys

- Users can generate API keys at [/settings/api](https://v5-user.chevereto.com/settings/api).
- Administrators can set the public API key for guest uploads at the [Dashboard panel](https://v5-admin.chevereto.com/settings/api#public-api-key).
