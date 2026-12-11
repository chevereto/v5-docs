---
sidebarDepth: 3
---

# Authorization

The Tenants API requires header authorization by passing the `X-API-Key` header with a Tenants API key.

```plain
X-API-Key: chv_key_here
```

## API keys

- System administrators can generate keys for the Tenants API using Tenants CLI. See [Create Tenants API key](../../application/reference/cli.md#create-tenants-api-key).

## Request signing

All requests to the Tenants API **must** include an `X-Signature` header containing an HMAC SHA256 signature of the request body.

```plain
X-Signature: your_hmac_sha256_signature
```

Generate the signature by hashing the raw request body (as a string) with `CHEVERETO_TENANTS_API_REQUEST_SECRET` using HMAC SHA256. The output must be in hexadecimal format.

::: code-group

```php [PHP]
$signature = hash_hmac('sha256', $body, 'your_request_secret');
```

```sh [Shell]
echo -n 'body string' | openssl dgst -sha256 -hmac 'your_request_secret' -r | awk '{print $1}'
```

:::
