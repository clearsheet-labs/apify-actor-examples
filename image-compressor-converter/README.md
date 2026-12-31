# Image Compressor and Converter

Compress, resize, and convert images from public URLs to WebP, AVIF, JPEG, or PNG. The dataset describes each converted image, and the image files are stored in the run's key-value store.

[Open Image Compressor and Converter on Apify](https://apify.com/clearsheet-labs/image-compressor-converter)

## Use cases

- **Reduce image sizes on a website.** Convert JPEG and PNG images to WebP and set `targetMaxKB` to limit the size of each file.
- **Prepare product images.** Use the `ecommerce-square` preset to create 1000 × 1000 images with padding.
- **Make social preview images.** Use the `og-card` preset to crop images to 1200 × 630.

## Input

[`input.json`](input.json):

```json
{
  "imageUrls": [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Fronalpstock_big.jpg/1280px-Fronalpstock_big.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Collage_of_Nine_Dogs.jpg/1280px-Collage_of_Nine_Dogs.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/4/47/PNG_transparency_demonstration_1.png",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg/1280px-%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/%22Zerynthia_polyxena%22.jpg/1280px-%22Zerynthia_polyxena%22.jpg",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/%22Wind_Mountain%22_Columbia_R_-_NARA_-_102278851_%28page_1%29.png/1280px-%22Wind_Mountain%22_Columbia_R_-_NARA_-_102278851_%28page_1%29.png"
  ],
  "outputFormat": "webp",
  "targetMaxKB": 100,
  "preset": "none"
}
```

[`input-square-jpeg.json`](input-square-jpeg.json): Convert images to square 1000 × 1000 JPEG files on a white background.

Only public HTTP and HTTPS image URLs are accepted. Images can be up to 12 MB and 25 megapixels. Failed images are recorded separately and are not charged. See the [Apify page](https://apify.com/clearsheet-labs/image-compressor-converter) for all input fields.

## Run the example

Follow the [setup steps](../README.md#quick-start), then run one of these commands from the repository root. Each command starts a separate run on your Apify account.

### Node.js

```bash
node image-compressor-converter/run.mjs
node image-compressor-converter/run.mjs image-compressor-converter/input-square-jpeg.json
```

### Python

```bash
python image-compressor-converter/run.py
python image-compressor-converter/run.py image-compressor-converter/input-square-jpeg.json
```

Both scripts save the full results as JSON and selected columns as CSV in the current directory. They also download the converted images to `image-compressor-converter-images/`.

### curl

```bash
curl --fail-with-body --silent --show-error --max-time 310 \
  -X POST "https://api.apify.com/v2/actors/clearsheet-labs~image-compressor-converter/run-sync-get-dataset-items?format=json" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  --data-binary @image-compressor-converter/input.json \
  -o image-compressor-converter-results.json
```

Download the first returned image with curl and jq:

```bash
curl --fail --silent --show-error \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  "$(jq -r '.[0].outputUrl' image-compressor-converter-results.json)" \
  -o "$(jq -r '.[0].outputKey' image-compressor-converter-results.json)"
```

## Sample output

[`sample-output.json`](sample-output.json) contains 6 trimmed records. This is the first one:

```json
{
  "index": 1,
  "source": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Fronalpstock_big.jpg/1280px-Fronalpstock_big.jpg",
  "inputFormat": "jpeg",
  "outputFormat": "webp",
  "inputWidth": 1280,
  "inputHeight": 575,
  "outputWidth": 1280,
  "outputHeight": 575,
  "inputBytes": 221419,
  "outputBytes": 89754,
  "savedPercent": 59.5,
  "qualityUsed": 47,
  "targetMaxKB": 100,
  "targetMet": true,
  "outputKey": "0001-1280px-Fronalpstock_big.webp",
  "outputUrl": "https://api.apify.com/v2/key-value-stores/<storeId>/records/0001-1280px-Fronalpstock_big.webp"
}
```

These six records are from a local run of `input.json` using images from Wikimedia Commons. The local file paths have been replaced with cloud-style URLs containing a `<storeId>` placeholder. In a cloud run, `outputUrl` points to the stored image. Live results change over time.

## Pricing

See the [Apify page](https://apify.com/clearsheet-labs/image-compressor-converter) for current pricing. As a rough guide, `input.json` costs about $0.018 for 6 images on the Free plan, with no start fee. Large images can incur an additional charge.
