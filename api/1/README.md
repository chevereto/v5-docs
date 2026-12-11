---
sidebarDepth: 3
---

# API V1 (legacy)

The API V1 allows you to programmatically upload files to Chevereto installations.

::: warning
This API has been deprecated and is considered legacy. Use the [API](../README.md) for new integrations, and see [Migrate to V5](migrate.md) to move existing ones.
:::

## Authorization

API V1 supports header authorization by passing the `X-API-Key` header with an API key.

```plain
X-API-Key: chv_key_here
```

API V1 also supports authorization by passing the `key` parameter in the request.

```plain
http://mysite.com/api/1/upload?key=chv_key_here
```

The `key` parameter can also be sent in the POST body:

```sh
curl -X POST \
    -F "key=chv_key_here" \
    -F "source=@/path/to/image.jpg" \
    http://mysite.com/api/1/upload
```

Prefer the `X-API-Key` header when possible: keys in URLs may be stored in server logs and browser history.

## API keys

- Users can generate API keys at [/settings/api](https://v5-user.chevereto.com/settings/api).
- Administrators can set the public API key for guest uploads at the [Dashboard panel](https://v5-admin.chevereto.com/settings/api#public-api-key).
