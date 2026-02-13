import { EventEmitter } from 'node:events';
import fs from 'node:fs/promises';
import { createLogger } from '../logger.js';
import { getLastNonEmptyLines } from './trackParser.js';

const logger = createLogger('Watcher');

export interface TrackChangeEvent {
  currentLine: string;
  previousLine: string;
}

export class TracklistWatcher extends EventEmitter {
  private watcher: ReturnType<typeof import('chokidar')['watch']> | null = null;
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private lastContent = '';
  private _trackCount = 0;
  private _lastChangeTime: number | null = null;

  constructor(private tracklistPath: string) {
    super();
  }

  get trackCount(): number {
    return this._trackCount;
  }

  get lastChangeTime(): number | null {
    return this._lastChangeTime;
  }

  async start(): Promise<void> {
    const chokidar = await import('chokidar');

    logger.info(`Watching: ${this.tracklistPath}`);

    this.watcher = chokidar.watch(this.tracklistPath, {
      persistent: true,
      awaitWriteFinish: {
        stabilityThreshold: 500,
        pollInterval: 100,
      },
    });

    this.watcher.on('change', () => this.onFileChanged());
    this.watcher.on('error', (err) => {
      logger.error('File watcher error:', err);
    });

    await this.readAndEmit();
  }

  private onFileChanged(): void {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.readAndEmit().catch((err) => {
        logger.error('Error reading tracklist after change:', err);
      });
    }, 500);
  }

  private async readAndEmit(): Promise<void> {
    try {
      const content = await fs.readFile(this.tracklistPath, 'utf-8');

      if (content === this.lastContent) return;
      this.lastContent = content;

      const lines = getLastNonEmptyLines(content, 2);
      if (lines.length === 0) return;

      const currentLine = lines[lines.length - 1]!;
      const previousLine = lines.length > 1 ? lines[lines.length - 2]! : '';

      this._trackCount = content.split(/\r?\n/).filter(l => l.trim().length > 0).length;
      this._lastChangeTime = Date.now();

      this.emit('trackChange', {
        currentLine,
        previousLine,
      } satisfies TrackChangeEvent);
    } catch (err: unknown) {
      if (err instanceof Error && 'code' in err && err.code === 'ENOENT') {
        logger.warn('Tracklist file does not exist yet, waiting...');
      } else {
        logger.error('Failed to read tracklist file:', err);
      }
    }
  }

  stop(): void {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.watcher?.close();
    this.watcher = null;
    logger.info('File watcher stopped');
  }
}
