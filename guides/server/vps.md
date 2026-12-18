# Install Chevereto on VPS

Bash scripts to install Chevereto in any VPS (Virtual Private Server) running Ubuntu or Debian.

::: tip Installation service available
Get our [installation service](https://chevereto.com/support) and we'll handle the installation, requirements, and configuration on your server for you.
:::

## Repository

The scripts and their full documentation live at [chevereto/vps](https://github.com/chevereto/vps/tree/5.0#readme). Check it for the stack details, script notes and extra scripts (Cloudflare remote IP, get, wipe leftovers).

## Quick start

Root login to your VPS and run the following commands.

### 1. Prepare

Install the system stack. Ubuntu LTS 26.04 is recommended, change `26.04` to match your system (available 20.04, 22.04, 24.04 and 26.04):

```sh
bash <(curl -s https://raw.githubusercontent.com/chevereto/vps/5.0/ubuntu/26.04/prepare.sh)
```

For Debian 12 use:

```sh
bash <(curl -s https://raw.githubusercontent.com/chevereto/vps/5.0/debian/12/prepare.sh)
```

Reboot the VPS to apply any pending kernel updates:

```sh
systemctl reboot
```

### 2. New

Download Chevereto and configure the server for it:

```sh
bash <(curl -s https://raw.githubusercontent.com/chevereto/vps/5.0/common/new.sh)
```

### 3. HTTPS

Mind to change `example.com` with the target domain(s):

```sh
certbot --apache -d example.com -d www.example.com
```

### 4. Install

Open your website and continue with [Chevereto Installation](../../application/installing/installation.md).
