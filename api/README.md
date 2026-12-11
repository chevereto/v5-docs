---
sidebarDepth: 3
---

# API V5

The API allows you to programmatically manage Chevereto resources.

| API                              | Use it for                                                         | Status                                 |
| -------------------------------- | ------------------------------------------------------------------ | -------------------------------------- |
| API V5 (this page)               | Apps and scripts that manage resources on behalf of a user         | <Badge type="tip" text="latest" />     |
| [Tenants API](tenants/README.md) | Managing tenants in a multi-tenant installation                    | <Badge type="tip" text="latest" />     |
| [API V1](1/README.md)            | Existing integrations that upload files. Don't use it for new ones | <Badge type="warning" text="legacy" /> |

## Authorization

API supports header authorization by passing the `X-API-Key` header with an API key.

```plain
X-API-Key: chv_key_here
```

API also works with the browser session, which requires the CSRF token.

## API keys

- Users can generate API keys at [/settings/api](https://v5-user.chevereto.com/settings/api).
- Administrators can set the public API key for guest uploads at the [Dashboard panel](https://v5-admin.chevereto.com/settings/api#public-api-key).

## First request

Get the account of the user who owns the API key:

```sh
curl --fail-with-body \
  -H "X-API-Key: chv_key_here" \
  http://mysite.com/api/account
```

Upload a file:

```sh
curl --fail-with-body -X POST \
  -H "X-API-Key: chv_key_here" \
  -F "file=@image.jpeg" \
  http://mysite.com/api/files
```

## Reference

The API reference is published at [schwager.chevereto.com](https://schwager.chevereto.com). Chevereto installations also include the API reference and specification files.

| Resource                                                        | Description      | Version                            |
| --------------------------------------------------------------- | ---------------- | ---------------------------------- |
| [API reference](https://schwager.chevereto.com/latest/api.html) | API V5 reference | <Badge type="tip" text="latest" /> |
| [api.yaml](https://schwager.chevereto.com/latest/api.yaml)      | API V5 spec      | <Badge type="tip" text="latest" /> |
