# Multi-storage

Chevereto can store uploaded files on one or more external storage servers instead of the server it runs on. This takes load off your origin server, lets you serve files from a CDN, and lets you add space as your website grows.

## Capabilities

* **Multiple storages** - Add as many upload storages as you need. Uploads are spread across all the active ones.
* **Storage capacity** - Set a capacity for each storage. When one is full, uploads go to another active storage that has room.
* **Media type per storage** - Choose whether a storage takes images, videos or both.
* **Public URL mapping** - Each storage has its own public URL, which can be a custom domain or a CDN.
* **Site storage** - Keep website assets such as avatars, backgrounds and logos apart from user uploads.
* **Storage tools** - Rebuild storage stats and migrate file records between storages.

## Storage APIs

Local storage, Amazon S3, S3 compatible are available in all editions. The S3 compatible API works with many hosted and self-hosted services, such as Cloudflare R2, DigitalOcean Spaces, Wasabi, Backblaze B2, MinIO and Ceph.

Chevereto Pro adds Google Cloud Storage, Microsoft Azure, Alibaba Cloud OSS, SFTP, FTP, OpenStack Swift and Backblaze B2 (legacy). See [Compare editions](../../introduction/editions/compare.md#storage-apis).

## Admin manual

* [Storage providers](https://v5-admin.chevereto.com/integrations/storage-providers) - How upload storage works, storage URLs, CDN setup and provider guides.
* [Upload storage settings](https://v5-admin.chevereto.com/settings/upload-storage) - Add and configure storages.
* [Site storage settings](https://v5-admin.chevereto.com/settings/site-storage) - Storage for website assets.
