import path from 'node:path';

export interface ParsedTrackLine {
  raw: string;
  filePath: string | null;
  displayText: string | null;
  timestamp: string | null;
}

const TIMESTAMP_REGEX = /^(\d{1,2}:\d{2})\s*:\s*(.+)$/;
const AUDIO_EXTENSIONS = ['.mp3', '.flac', '.wav', '.ogg', '.aac', '.m4a', '.wma', '.aiff'];

function looksLikeFilePath(text: string): boolean {
  const trimmed = text.trim();
  if (/^[A-Za-z]:\\/.test(trimmed) || trimmed.startsWith('/') || trimmed.startsWith('\\\\')) {
    const ext = path.extname(trimmed).toLowerCase();
    return AUDIO_EXTENSIONS.includes(ext);
  }
  return false;
}

export function parseTrackLine(line: string): ParsedTrackLine {
  const trimmed = line.trim();
  const result: ParsedTrackLine = {
    raw: trimmed,
    filePath: null,
    displayText: null,
    timestamp: null,
  };

  const match = trimmed.match(TIMESTAMP_REGEX);
  if (match) {
    result.timestamp = match[1]!;
    const content = match[2]!.trim();

    if (looksLikeFilePath(content)) {
      result.filePath = content;
    } else {
      result.displayText = content;
    }
    return result;
  }

  if (looksLikeFilePath(trimmed)) {
    result.filePath = trimmed;
    return result;
  }

  result.displayText = trimmed;
  return result;
}

export function getLastNonEmptyLines(content: string, count: number): string[] {
  const lines = content.split(/\r?\n/).filter(l => l.trim().length > 0);
  return lines.slice(-count);
}
