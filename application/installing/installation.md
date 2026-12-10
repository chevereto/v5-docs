# Installation

If you want to run Chevereto on your own server, you need to install the self-hosted software.

::: info Chevereto Cloud
Don't want to manage servers? [Chevereto Cloud](https://cloud.chevereto.com) handles the infrastructure for you, with no installation required.
:::

::: tip Installation service available
Get our [installation service](https://chevereto.com/support) and we'll handle the installation, requirements, and configuration on your server for you.
:::

## Install using Docker

Docker is the recommended way to install Chevereto as it simplifies the process and provides a consistent environment for all requirements.

* [Chevereto Docker](../../guides/docker/README.md) (all-in-one, multi-website setup)
* [Chevereto Pure Docker](../../guides/docker/pure-docker.md)

## Install using VPS

If you prefer to install Chevereto on a VPS (Virtual Private Server), you can follow the guides below.

* [Chevereto VPS](../../guides/server/vps.md)
* [Chevereto cPanel](../../guides/cpanel/README.md)
* [Chevereto Plesk](../../guides/plesk/README.md)

### Third-party installers

::: warning
The installers listed below are built and maintained by third parties. Chevereto isn't affiliated with them or involved in their development.
:::

Several hosting control panels and deployment platforms offer Chevereto through their app installers:

* [Chevereto at CloudPanel](https://www.cloudpanel.io/supported-applications/#:~:text=Chevereto)
* [Chevereto at Dokploy](https://dokploy.com/templates/chevereto)
* [Chevereto at EasyPanel](https://easypanel.io/docs/templates/chevereto)
* [Chevereto at Installatron](https://installatron.com/chevereto)
* [Chevereto at Softaculous](https://softaculous.com/apps/galleries/Chevereto)
* [Chevereto at SwiftWave](https://swiftwave.org/docs/dashboard/swiftwave_app_store/)
* [Chevereto on Railway](https://railway.com/deploy/chevereto)

## User-provided guides

::: warning
The guides listed below are written and maintained by members of the community. Chevereto isn't affiliated with their authors or involved in their content.
:::

### Synology NAS

If you're using a Synology NAS, you can follow this guide to install Chevereto:

* [Chevereto Synology NAS](https://mariushosting.com/how-to-install-chevereto-on-your-synology-nas/) (Portainer)

## Install using release package

The release package is a ZIP file that contains the application source code and all required dependencies. To install using the release package implies to download the package and extract it in the target website directory.

### Manual installation (CLI)

Run the following command to download and extract the package in your current working directory. You will be prompted for a license key; if you don't provide one, the free edition will be downloaded.

```sh
bash <(curl -s https://raw.githubusercontent.com/chevereto/vps/4.3/common/get.sh)
```

### Manual installation (GUI)

* Download chevereto release package:
  * [Paid edition](https://chevereto.com/panel/downloads)
  * [Free edition](https://github.com/chevereto/chevereto/releases)
* Unzip the package in your local machine
* Upload all the files from the unzipped release package to your target website directory, usually a folder named `public_html`
* Open your target website URL and follow the [Setup instructions](#setup)

## Setup

After provisioning the software files, Chevereto is ready for setup. This step is only required the first time and creates the database tables and admin user.

* Setup via HTTP

  Open your website URL in a web browser and follow the setup instructions. The setup will guide you through the process of configuring your database and first admin user.

* Setup via CLI

  Run the [install command](../reference/cli.md#install) in your terminal to setup Chevereto.
