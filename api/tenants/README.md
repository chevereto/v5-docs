---
sidebarDepth: 3
---

# Tenants API

The Tenants API allows you to manage tenants in a [multi-tenant](../../application/configuration/multitenancy.md) Chevereto installation.

## Authorization

The Tenants API requires header authorization by passing the `X-API-Key` header with a Tenants API key.

```plain
X-API-Key: chv_key_here
```

Every request must also be signed. See [Request signing](signing.md).

## API keys

- System administrators can generate keys for the Tenants API using Tenants CLI. See [Create Tenants API key](../../application/reference/cli.md#create-tenants-api-key).

## Reference

The Tenants API reference is published at [schwager.chevereto.com](https://schwager.chevereto.com). Chevereto installations also include the Tenants API reference and specification files.

| Resource                                                                        | Description           | Version                            |
| ------------------------------------------------------------------------------- | --------------------- | ---------------------------------- |
| [Tenants API reference](https://schwager.chevereto.com/latest/tenants-api.html) | Tenants API reference | <Badge type="tip" text="latest" /> |
| [tenants-api.yaml](https://schwager.chevereto.com/latest/tenants-api.yaml)      | Tenants API spec      | <Badge type="tip" text="latest" /> |
