import path from 'node:path';
import { createLogger } from '../logger.js';

const logger = createLogger('Metadata');

const JUNK_PATTERNS = [
  /MP3WEBSITE\.COM/gi,
  /www\.\S+\.\w{2,4}/gi,
  /https?:\/\/\S+/gi,
  /\[.*?(?:download|free|mp3|tag).*?\]/gi,
  /\(.*?(?:download|free|mp3|tag).*?\)/gi,
  /^\s*-\s*/,
  /\s*-\s*$/,
];

function cleanTag(value: string | undefined): string | null {
  if (!value) return null;
  let cleaned = value;
  for (const pattern of JUNK_PATTERNS) {
    cleaned = cleaned.replace(pattern, '');
  }
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  return cleaned.length > 0 ? cleaned : null;
}

function parseFilename(filePath: string): string {
  const basename = path.basename(filePath, path.extname(filePath));
  return basename
    .replace(/^\d+[\s._-]+/, '')
    .replace(/_/g, ' ')
    .trim();
}

export async function readTrackMetadata(filePath: string): Promise<string> {
  try {
    const { parseFile } = await import('music-metadata');
    const metadata = await parseFile(filePath);
    const artist = cleanTag(metadata.common.artist);
    const title = cleanTag(metadata.common.title);

    if (artist && title) {
      return `${artist} - ${title}`;
    }
    if (title) {
      return title;
    }
    if (artist) {
      return artist;
    }
  } catch (err) {
    logger.warn(`Could not read metadata from ${filePath}:`, err instanceof Error ? err.message : err);
  }

  return parseFilename(filePath);
}
