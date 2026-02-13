import { createLogger } from '../logger.js';

const logger = createLogger('Converter');

const TIMESTAMP_REGEX = /^(\d{1,2}:\d{2})\s*:\s*(.+)$/;
const OFFSET_SECONDS = 50;

interface ParsedEntry {
  minutes: number;
  trackText: string;
}

function parseTimestampToMinutes(timestamp: string): number {
  const parts = timestamp.split(':');
  const hours = parseInt(parts[0]!, 10);
  const mins = parseInt(parts[1]!, 10);
  return hours * 60 + mins;
}

function formatSeconds(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function convertTracklist(content: string): string {
  const lines = content.split(/\r?\n/).filter(l => l.trim().length > 0);

  if (lines.length === 0) {
    logger.warn('No tracks found in input');
    return '';
  }

  const entries: ParsedEntry[] = [];

  for (const line of lines) {
    const match = line.trim().match(TIMESTAMP_REGEX);
    if (match) {
      entries.push({
        minutes: parseTimestampToMinutes(match[1]!),
        trackText: match[2]!.trim(),
      });
    } else {
      // Lines without timestamps are kept as-is with 00:00:00
      entries.push({
        minutes: -1,
        trackText: line.trim(),
      });
    }
  }

  if (entries.length === 0) {
    return '';
  }

  // Normalize minutes to handle midnight crossover:
  // If a timestamp is smaller than the previous one, a new day started - add 24h (1440 min)
  let dayOffset = 0;
  for (let i = 1; i < entries.length; i++) {
    const prev = entries[i - 1]!;
    const curr = entries[i]!;
    if (prev.minutes >= 0 && curr.minutes >= 0 && curr.minutes < prev.minutes - dayOffset) {
      dayOffset += 1440;
    }
    if (curr.minutes >= 0) {
      curr.minutes += dayOffset;
    }
  }

  const baseMinutes = entries[0]!.minutes;
  const outputLines: string[] = [];

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i]!;

    if (i === 0) {
      outputLines.push(`00:00:00 ${entry.trackText}`);
    } else if (entry.minutes >= 0 && baseMinutes >= 0) {
      const diffMinutes = entry.minutes - baseMinutes;
      const totalSeconds = diffMinutes * 60 + OFFSET_SECONDS;
      outputLines.push(`${formatSeconds(totalSeconds)} ${entry.trackText}`);
    } else {
      outputLines.push(`??:??:?? ${entry.trackText}`);
    }
  }

  logger.info(`Converted ${outputLines.length} tracks`);
  logger.info(`Set duration: ${outputLines.length > 1 ? outputLines[outputLines.length - 1]!.split(' ')[0] : '00:00:00'}+`);

  return outputLines.join('\n');
}
