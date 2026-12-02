# Multi-tenant

Chevereto can host many websites from a single installation. Each website, called a tenant, has its own hostname, users, files, settings and storage, and works as if it were a standalone Chevereto website. All tenants share the same application code, so you install, update and maintain Chevereto once for all of them.

Multitenancy is meant for service providers and organizations that run many Chevereto websites, such as offering Chevereto as a service to customers or running separate websites for different teams or brands.

## Capabilities

* **Isolated tenants** - Tenants don't see each other's users, files or settings. Each tenant has its own administrators and Dashboard.
* **Hostname routing** - Each tenant is bound to a hostname. Chevereto serves the right tenant based on the domain the visitor uses.
* **Database isolation** - Keep each tenant in its own database, or share one database with separate tables per tenant.
* **Per-tenant storage** - Each tenant configures its own site storage and upload storage.
* **Plans** - Group limits and settings into plans, then assign tenants to a plan. A tenant can override what its plan defines.
* **Enforced settings** - Apply settings to every tenant at once, which tenants and plans can't override.
* **Encrypted configuration** - Tenant and plan environment values are stored encrypted.
* **SaaS context** - Hide or disable features that would let tenants affect each other or the host system, such as self-upgrades and system information.
* **Shared background jobs** - A single jobs worker handles background tasks for all tenants.
* **One update for all** - Update Chevereto once and apply database migrations to every tenant with one command.
* **Tenants CLI and API** - Create, edit, enable, disable and delete tenants from the command line or through the [Tenants API](../../api/4/tenants.md).

See [Compare editions](../../introduction/editions/compare.md#system) for availability.

## Configuration

* [Multitenancy](../configuration/multitenancy.md) - Enable multitenancy, manage plans and tenants, run jobs and apply updates.
* [Tenants API](../../api/4/tenants.md) - Manage tenants over HTTP.
* [Tenants CLI](../reference/cli.md#tenants-cli) - Command reference for the tenants console.
