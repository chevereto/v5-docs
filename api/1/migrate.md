---
sidebarDepth: 3
---

# Migrate to V5

[API V5](../README.md) replaces the API V1 [file upload](./file-upload.md) with `POST /api/files`. The same API keys work in both.

## Request

|         | API V1                                | API V5                  |
| ------- | ------------------------------------- | ----------------------- |
| URL     | `/api/1/upload`                       | `/api/files`            |
| Method  | POST or GET                           | POST                    |
| Body    | Form fields or query string           | `multipart/form-data`   |
| API key | `X-API-Key` header or `key` parameter | `X-API-Key` header only |

```sh
curl --fail-with-body -X POST \
  -H "X-API-Key: chv_key_here" \
  -F "file=@image.jpeg" \
  http://mysite.com/api/files
```

## Parameters

| API V1                 | API V5          | Notes                            |
| ---------------------- | --------------- | -------------------------------- |
| `source` (binary file) | `file`          |                                  |
| `source` (URL)         | `url`           |                                  |
| `source` (base64)      | `file`          | Decode and send the binary file. |
| `key`                  |                 | Send the `X-API-Key` header.     |
| `title`                | `title`         |                                  |
| `description`          | `description`   |                                  |
| `tags`                 | `tags`          |                                  |
| `album_id`             | `album_id`      |                                  |
| `category_id`          | `category_id`   |                                  |
| `expiration`           | `expiration`    |                                  |
| `nsfw`                 | `nsfw`          |                                  |
| `use_file_date`        | `use_file_date` |                                  |
| `width`                | `width`         |                                  |
| `format`               |                 | Responses are always JSON.       |

## Response

API V5 responds with `201 Created` and the file object as the JSON body. There is no `status_code`, `status_txt` or `image` wrapper.

| API V1             | API V5       |
| ------------------ | ------------ |
| `image.url`        | `file.url`   |
| `image.url_viewer` | `url_viewer` |
| `image.url_short`  | `url_short`  |
| `image.delete_url` | `delete_url` |

See the [API reference](https://schwager.chevereto.com/latest/api.html#POST/api/files) for the full response.
