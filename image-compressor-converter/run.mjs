import { ApifyClient } from 'apify-client';
import { existsSync } from 'node:fs';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const token = process.env.APIFY_TOKEN;
if (!token) throw new Error('Set the APIFY_TOKEN environment variable first.');

const arg = process.argv[2];
let inputPath = path.join(here, 'input.json');
if (arg) {
  inputPath = existsSync(arg) ? path.resolve(arg) : path.join(here, arg);
}
const input = JSON.parse(await readFile(inputPath, 'utf8'));

const client = new ApifyClient({ token });
const run = await client.actor('clearsheet-labs/image-compressor-converter').call(input);
if (run.status !== 'SUCCEEDED') {
  throw new Error(`Actor run ${run.id} ended with status ${run.status}.`);
}

const { items } = await client.dataset(run.defaultDatasetId).listItems();

const columns = ["index", "source", "outputFormat", "outputWidth", "outputHeight", "inputBytes", "outputBytes", "savedPercent", "targetMet", "outputUrl"];
function csvCell(value) {
  if (value === null || value === undefined) return '""';
  let text = Array.isArray(value) ? value.join('; ') : String(value);
  // Keep spreadsheet apps from treating text as a formula.
  if (typeof value !== 'number' && /^[=+\-@\t\r]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}
const csv = [
  columns.map(csvCell).join(','),
  ...items.map((item) => columns.map((column) => csvCell(item[column])).join(',')),
].join('\n');

await writeFile('image-compressor-converter-results.json', JSON.stringify(items, null, 2) + '\n');
await writeFile('image-compressor-converter-results.csv', csv + '\n');
console.log(`Saved ${items.length} results to image-compressor-converter-results.json and image-compressor-converter-results.csv.`);

await mkdir('image-compressor-converter-images', { recursive: true });
const store = client.keyValueStore(run.defaultKeyValueStoreId);
for (const item of items) {
  const record = await store.getRecord(item.outputKey, { buffer: true });
  if (!record) throw new Error('Missing image: ' + item.outputKey);
  await writeFile(path.join('image-compressor-converter-images', path.basename(item.outputKey)), record.value);
}
console.log('Downloaded ' + items.length + ' images to image-compressor-converter-images/.');
