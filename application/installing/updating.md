---
outline: [2, 4]
---

# Updating

This process is for instances already running **Chevereto V5**. The process consist in update software files and then carry the database schema migration.

## Package update

To update the software files depends on how you installed Chevereto. Follow the instructions for your installation method.

### Docker

When using Docker it will required to re-build the Chevereto image ([make image](https://github.com/chevereto/docker/blob/5.0/docs/BUILDING.md) or [docker build](https://github.com/chevereto/docker/blob/5.0/docs/PURE-DOCKER.md)) and then re-start the containers.

Refer to [UPDATING](https://github.com/chevereto/docker/blob/5.0/docs/UPDATING.md) for instructions.

### Release package

**Note:** For paid edition and if you haven't entered your license key make to visit `/dashboard/?license` first.

#### CLI package update

For CLI driven update run the following command:

```sh
php app/upgrading.php
```

#### Web dashboard update

* Go to `/dashboard`
* Click on **Check upgrades** button
* Follow the on-screen upgrade instructions

If you need to force upgrade (re-download software files) you can do it by accessing to `/dashboard/?upgrade`.

#### Manual package update

For manual upgrade refer to [Installing](installation.md#install-using-release-package) for instructions on how to provide the software files.

## Database migrate

Once the software files gets updated it will required to migrate the Chevereto database schema. This process can be carried on CLI context (recommended) or via web interface.

### CLI database migrate <Badge type="tip" text="recommended" />

To migrate Chevereto database from the command line:

* SSH and `cd` to your Chevereto application directory
* Run [Database migrate command](../reference/cli.md#database-migrate)

### Web interface database migrate

::: warning
This method is prone to HTTP request timeouts and interruptions, especially for large databases. It is recommended to use the CLI method whenever possible.
:::

To migrate Chevereto database via web:

* Login as Admin
* Go to `/update`
