# Compare editions

This is a brief overview of the features available across Chevereto editions ([Chevereto Free](./chevereto-free.md), [Chevereto Lite](./chevereto-lite.md), and [Chevereto Pro](./chevereto-pro.md)).

For a closer look at all the features in action, request a demo of the Chevereto Pro edition at [chevereto.com](https://chevereto.com).

## Files supported

Upload and share the following media types from device file browser, drag and drop, on-the-fly device camera, clipboard, URL, ShareX and via API.

* image/avif
* image/jxl
* image/jpeg
* image/gif
* image/png
* image/webp
* image/bmp
* video/quicktime
* video/mp4
* video/webm

## Uploading

* Image & Video uploads
* AVIF JXL JPEG PNG BMP GIF WEBP MOV MP4 WEBM
* Chunked uploads
* Lossless media handling (JPEG auto-orientation & EXIF removal)
* User uploads, guest uploads
* API uploading (ShareX, etc)
* Equirectangular 360° images (including GoPro 360 photos)
* EXIF data (read, strip)
* Clipboard upload (copy/paste)
* Drag-and-drop upload (drop zone)
* File delete link
* Time-based auto-remove uploads
* Generate thumbs & medium sized images
* Generate video frame image
* Duplicate media detection
* Auto file-naming options
* Storage modes (date, direct)
* Upload user interface (container, page)
* Upload plugin (PUP.js, postMessage)
* Bulk importer (batch upload)

| Uploading features      |   Free    |   Lite    |  Pro  |
| ----------------------- | :-------: | :-------: | :---: |
| Upload moderation       |     –     |     –     |   ✅   |
| Watermark image uploads |     –     |     ✅     |   ✅   |
| Site storage API        | Local, S3 | Local, S3 |  All  |
| Upload storage API      | Local, S3 | Local, S3 |  All  |

## Storage APIs

| Storage API           | Free  | Lite  |  Pro  |
| --------------------- | :---: | :---: | :---: |
| Local                 |   ✅   |   ✅   |   ✅   |
| Amazon S3             |   ✅   |   ✅   |   ✅   |
| S3 compatible         |   ✅   |   ✅   |   ✅   |
| Cloudflare R2         |   ✅   |   ✅   |   ✅   |
| Google Cloud Storage  |   –   |   –   |   ✅   |
| Microsoft Azure       |   –   |   –   |   ✅   |
| Alibaba Cloud OSS     |   –   |   –   |   ✅   |
| SFTP                  |   –   |   –   |   ✅   |
| FTP                   |   –   |   –   |   ✅   |
| OpenStack Swift       |   –   |   –   |   ✅   |
| Backblaze B2 (legacy) |   –   |   –   |   ✅   |

## Content

* Listing viewer
* Slideshow (fullscreen image & video playback with timeline, mute and keyboard controls)
* Dedicated Media, Album, Tags & Users listings
* Configure items per page
* Listing type (paginated/endless)
* Image listing size (fixed, fluid)
* Configure album listing requirement
* Configure listing columns per device (mobile, tablet, etc.)

## Organization

* User defined Tags
* Albums & Sub-albums (nested)
* Categories
* Search
* Explore & Discovery

## Tags

* On-the-fly tag creation
* Tag description
* Tag listings
* Tag filtering (users, albums)
* Tag autocomplete
* Top tags
* EXIF camera model auto-tagging

## Album

* Nested albums (breadcrumbs)
* Album cover image
* Album privacy
* Album password
* Album description
* Liked albums listing

## Sharing

* Direct link sharing
* Sharing button
* Media oEmbed
* HTML, Markdown & BBCodes
* Embed codes on upload complete
* Embed codes on selected media
* Embed codes media page
* Download links for files
* Native device sharing (Web Share API)

## User

* Multi-user support
* User profiles
* Private user profiles
* User-based API
* Roles available: admin, manager & user
* User management
* Guest API
* User avatars (circle style)
* Login last seen tracking

## Social

* Call-to-action album buttons
* Random button
* List users

| Social features | Free  | Lite  |  Pro  |
| --------------- | :---: | :---: | :---: |
| Followers       |   –   |   ✅   |   ✅   |
| Likes           |   –   |   ✅   |   ✅   |
| Notifications   |   –   |   ✅   |   ✅   |

## Security

* Two-Factor Authentication (2FA)
* Encrypt secrets
* Encrypted system variables (cipher)
* Crypt-salted IDs
* Argon2id password hashing
* HMAC signed tokens, uploads and API keys
* CSRF protection
* Restricted password reset and 2FA after repeated failures
* TLS verification on outgoing requests
* Trusted proxies support (including Cloudflare)

| Feature    | Free  | Lite  |  Pro  |
| ---------- | :---: | :---: | :---: |
| IP banning |   –   |   –   |   ✅   |
| Stop words |   –   |   –   |   ✅   |

## Admin

* Album creation on behalf of users
* Dashboard (admin UI)
* System stats & usage
* Website name
* Website document title
* Website description
* Website privacy mode (public, private)
* Default timezone
* Uploadable file extensions
* Guest uploads auto delete
* Upload threads
* Upload maximum image size
* Upload EXIF removal
* Upload max file size (users and guest)
* Upload path
* Upload file naming
* Upload thumb size
* Upload medium size and dimension
* Semantics
* Default palette
* Default font
* Image load max file size
* Image first tab
* Embed codes (content)
* Custom JS & CSS
* Universal CDN support
* [Default language](https://v5-admin.chevereto.com/settings/languages.html#default-language)
* API settings (availability)
* User profile view

| Admin features                                                                                | Free  | Lite  |  Pro  |
| --------------------------------------------------------------------------------------------- | :---: | :---: | :---: |
| Guest API key                                                                                 |   ✅   |   ✅   |   ✅   |
| Homepage style                                                                                |   ✅   |   ✅   |   ✅   |
| Homepage cover images (slideshow)                                                             |   –   |   ✅   |   ✅   |
| Homepage title & paragraph                                                                    |   –   |   ✅   |   ✅   |
| Homepage call to action                                                                       |   –   |   ✅   |   ✅   |
| Pages                                                                                         |   –   |   ✅   |   ✅   |
| Lock NSFW editing                                                                             |   –   |   ✅   |   ✅   |
| User min age required                                                                         |   –   |   ✅   |   ✅   |
| User avatar max file size                                                                     |   –   |   ✅   |   ✅   |
| User background max file size                                                                 |   –   |   ✅   |   ✅   |
| Logo & branding                                                                               |   –   |   ✅   |   ✅   |
| Logo favicon image                                                                            |   –   |   ✅   |   ✅   |
| Logo type (vector, image, text)                                                               |   –   |   ✅   |   ✅   |
| Logo height                                                                                   |   –   |   ✅   |   ✅   |
| OAuth2 login providers (X, Facebook, Google, Discord, etc)                                    |   –   |   ✅   |   ✅   |
| Hide "Powered by Chevereto" footer                                                            |   –   |   –   |   ✅   |
| [Enabled languages](https://v5-admin.chevereto.com/settings/languages.html#enabled-languages) |   –   |   –   |   ✅   |
| Routing (user, image, video, album)                                                           |   –   |   –   |   ✅   |
| Routing root                                                                                  |   –   |   –   |   ✅   |
| External services                                                                             |   –   |   –   |   ✅   |
| Comments API (Disqus, JS)                                                                     |   –   |   –   |   ✅   |
| Analytics code                                                                                |   –   |   –   |   ✅   |
| Akismet spam protection                                                                       |   –   |   –   |   ✅   |
| StopForumSpam spam protection                                                                 |   –   |   –   |   ✅   |
| CAPTCHA (reCAPTCHA v2/v3, hCaptcha, Cloudflare Turnstile)                                     |   –   |   –   |   ✅   |
| Configurable CAPTCHA threshold                                                                |   –   |   –   |   ✅   |
| Shield by Project Arachnid                                                                    |   –   |   –   |   ✅   |
| Banners                                                                                       |   –   |   –   |   ✅   |

## Admin toggles

* Search (users and guest)
* Explore (users and guest)
* Random (users and guest)
* NSFW listings
* Blur NSFW content
* NSFW on random mode
* Upload toggle (users, guest; guest disabled by default)
* Upload (URL)
* Upload embed codes
* Upload redirection
* Upload duplication
* Upload expiration
* Upload NSFW checkbox
* Download button
* Right click
* Show Exif data
* Social share buttons
* Guest album creation
* User color palette selection
* System notices display
* Automatic updates check
* Dump update query
* Debug errors

| Admin toggles                                                                               | Free  | Lite  |  Pro  |
| ------------------------------------------------------------------------------------------- | :---: | :---: | :---: |
| User sign up (disabled by default)                                                          |   ✅   |   ✅   |   ✅   |
| User content delete                                                                         |   ✅   |   ✅   |   ✅   |
| Consent screen (age gate)                                                                   |   –   |   ✅   |   ✅   |
| User notify sign up                                                                         |   –   |   ✅   |   ✅   |
| User email confirmation                                                                     |   –   |   ✅   |   ✅   |
| User email for social login                                                                 |   –   |   ✅   |   ✅   |
| Watermarks                                                                                  |   –   |   ✅   |   ✅   |
| [Auto language](https://v5-admin.chevereto.com/settings/languages.html#auto-language)       |   –   |   –   |   ✅   |
| [Language chooser](https://v5-admin.chevereto.com/settings/languages.html#language-chooser) |   –   |   –   |   ✅   |
| SEO URLs (media and album)                                                                  |   –   |   –   |   ✅   |
| Banners on NSFW                                                                             |   –   |   –   |   ✅   |
| Upload moderation                                                                           |   –   |   –   |   ✅   |
| Cookie law compliance                                                                       |   –   |   –   |   ✅   |
| Flood protection                                                                            |   –   |   –   |   ✅   |

## System

* Multitenancy support (Tenants API, Tenants CLI)
* Image handling using GD, ImageMagick or libvips
* Theme palettes (10)
* One-click upgrade (web, CLI; not available on Docker)
* Maintenance mode
* Email sending (SMTP, Amazon SES, Azure, Brevo, Mailgun, Mailjet, Mailtrap, Microsoft Graph, Postmark, Resend, SendGrid, and more)
* Cipher IDs
* Export user
* Docker support
* Traefik integration (including Cloudflare middleware)
* CLI console (update-check, stats-rebuild, cache tools, etc.)
* Built-in debugger ([xrDebug](https://xrdebug.com))
* REPL (PsySH)
* Background file queue handling
* Application-level caching
* Configurable cache TTL
* Cache stampede protection
* Hreflang HTML tags
* Upload storage tools (regen stats, migrate records)
* Test-email tool

## System tooling support

* [FFmpeg](https://www.ffmpeg.org)
* [libvips](https://www.libvips.org)
* [ImageMagick](https://imagemagick.org)
* [ExifTool](https://exiftool.org)
* [exiftran](https://github.com/kraxel/fbida/blob/master/exiftran.c)
