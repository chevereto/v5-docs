# Utilities

Chevereto uses some command-line utilities to perform certain tasks. These utilities are not required for the basic operation of Chevereto, but they are recommended for optimal performance and functionality.

The binaries should be available at the system path, alternatively you can configure the [binary location](../configuration/environment.md#binary-paths) manually.

## FFmpeg

`ffmpeg` `ffprobe`

- [FFmpeg website](https://ffmpeg.org)

Chevereto requires FFmpeg and FFprobe to process video uploads. These tools are used to generate video thumbnails and detect video metadata.

## ExifTool

`exiftool`

- [ExifTool website](https://exiftool.org)

Chevereto requires ExifTool to lossless strip image metadata.

## exiftran

`exiftran`

- [exiftran repository](https://github.com/kraxel/fbida/blob/master/exiftran.c)

Chevereto requires exiftran to lossless auto-orientate images.

## ImageMagick

`imagemagick`

- [ImageMagick website](https://imagemagick.org)

Chevereto uses ImageMagick as the default [image library](php.md#image-library) for its broad format compatibility. Unlike the other utilities, ImageMagick is a shared library loaded through the PHP [Imagick](https://www.php.net/manual/en/book.imagick.php) extension, so it requires the `imagick` extension.

Make sure that ImageMagick is compiled with support for the image formats you need (`AVIF JXL JPEG PNG BMP GIF WEBP`). You can check the supported formats with:

```sh
php -r 'print_r(Imagick::queryFormats());'
```

To explicitly use ImageMagick set the following [ENV](../configuration/environment.md#image-handling-variables):

```php
CHEVERETO_IMAGE_LIBRARY=imagick
```

## libvips

`libvips`

- [libvips website](https://www.libvips.org)

Chevereto can use libvips as [image library](php.md#image-library) for fast and memory efficient image processing. Unlike the other utilities, libvips is a shared library loaded through PHP [FFI](https://www.php.net/manual/en/book.ffi.php), so it requires the `ffi` extension with `ffi.enable = true`.

To use libvips set the following [ENV](../configuration/environment.md#image-handling-variables):

```php
CHEVERETO_IMAGE_LIBRARY=vips
```
