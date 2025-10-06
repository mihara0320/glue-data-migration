import { promises as fs } from 'fs';
import * as path from 'path';
import Papa from 'papaparse';

const currentDir = path.dirname(new URL(import.meta.url).pathname);

async function readRawCSVFiles() {
  const rawCSVDir = path.join(currentDir, '../rawCSV');
  const files = await fs.readdir(rawCSVDir);
  const csvFiles = files.filter(file => file.endsWith('.csv'));

  for (const file of csvFiles) {
    const filePath = path.join(rawCSVDir, file);
    const content = await fs.readFile(filePath, 'utf-8');
    console.log(`Parsed contents of ${file}:`);
    const parsed = Papa.parse(content, { header: true });
    console.log(parsed.data);
  }
}

readRawCSVFiles().catch(console.error);

console.log('Hello, World!');
