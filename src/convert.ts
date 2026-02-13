import fs from 'node:fs/promises';
import { convertTracklist } from './tracklist/tracklistConverter.js';
import { createLogger } from './logger.js';

const logger = createLogger('Convert');

async function main(): Promise<void> {
  const inputPath = process.argv[2] || './toconvert.txt';
  const outputPath = process.argv[3] || './output/tracklist_export.txt';

  logger.info(`Input: ${inputPath}`);
  logger.info(`Output: ${outputPath}`);

  let content: string;
  try {
    content = await fs.readFile(inputPath, 'utf-8');
  } catch (err) {
    logger.error(`Could not read input file "${inputPath}".`);
    logger.error('Make sure the file exists. The bot auto-saves it when a session ends,');
    logger.error('or you can copy tracklist.txt manually.');
    process.exit(1);
  }

  const result = convertTracklist(content);

  if (!result) {
    logger.warn('No tracks to convert. Is the input file empty?');
    process.exit(0);
  }

  try {
    const { mkdir } = await import('node:fs/promises');
    const { dirname } = await import('node:path');
    await mkdir(dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, result, 'utf-8');
    logger.info(`Tracklist exported to: ${outputPath}`);
  } catch (err) {
    logger.error('Failed to write output file:', err);
    process.exit(1);
  }

  console.log('\n--- Exported Tracklist ---');
  console.log(result);
  console.log('--- End ---\n');
}

main();
