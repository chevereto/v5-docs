---
sidebarDepth: 3
---

# Tenants API

The Tenants API allows you to manage tenants in a multi-tenant Chevereto installation.

The endpoints are documented in the [Tenants API reference](https://schwager.chevereto.com/latest/tenants-api.html) ([API V5](../5/README.md#tenants-api)).

## Authorization

The Tenants API **requires** a key which can be generated using the [Tenants CLI tool](../../application/reference/cli.md#create-tenants-api-key).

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
