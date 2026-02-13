import fs from 'node:fs/promises';
import { loadConfig } from './config.js';
import { createLogger } from './logger.js';
import { createAuthProvider } from './auth/authProvider.js';
import { CommandRegistry } from './chat/commandRegistry.js';
import { TwitchChatBot } from './chat/chatBot.js';
import { TracklistWatcher } from './tracklist/tracklistWatcher.js';
import type { TrackChangeEvent } from './tracklist/tracklistWatcher.js';
import { parseTrackLine } from './tracklist/trackParser.js';
import { readTrackMetadata } from './tracklist/metadataReader.js';
import { ObsWriter } from './output/obsWriter.js';
import type { TrackState } from './commands/types.js';
import { pingCommand } from './commands/ping.js';
import { currentCommand } from './commands/current.js';
import { prevCommand } from './commands/prev.js';

const logger = createLogger('Main');

async function resolveTrackDisplay(parsed: ReturnType<typeof parseTrackLine>): Promise<string> {
  if (parsed.filePath) {
    return readTrackMetadata(parsed.filePath);
  }
  return parsed.displayText ?? parsed.raw;
}

async function autoSaveTracklist(
  tracklistPath: string,
  toConvertPath: string,
): Promise<void> {
  try {
    const content = await fs.readFile(tracklistPath, 'utf-8');
    await fs.writeFile(toConvertPath, content, 'utf-8');
    logger.info(`Session tracklist auto-saved to ${toConvertPath}`);
  } catch (err) {
    logger.error('Failed to auto-save tracklist:', err);
  }
}

async function main(): Promise<void> {
  logger.info('Starting Twitch Tools Tracklisting...');

  const config = loadConfig();
  logger.info(`Channels: ${config.twitch.channels.join(', ')}`);
  logger.info(`VDJ History: ${config.tracklist.historyPath}`);

  // Auth
  const authProvider = await createAuthProvider(config);

  // Track state (shared between watcher and commands)
  const trackState: TrackState = { current: null, previous: null };

  // OBS writer
  const obsWriter = new ObsWriter(config.output.currentFile, config.output.previousFile);

  // Tracklist watcher
  const watcher = new TracklistWatcher(config.tracklist.tracklistFile);

  watcher.on('trackChange', async (event: TrackChangeEvent) => {
    const currentParsed = parseTrackLine(event.currentLine);
    const previousParsed = parseTrackLine(event.previousLine);

    const currentDisplay = await resolveTrackDisplay(currentParsed);
    const previousDisplay = event.previousLine
      ? await resolveTrackDisplay(previousParsed)
      : null;

    trackState.current = currentDisplay;
    trackState.previous = previousDisplay;

    await obsWriter.writeTrackInfo(currentDisplay, previousDisplay);
  });

  // Auto-save: check every 60s if session appears to have ended
  let autoSaved = false;
  const idleCheckInterval = setInterval(async () => {
    const lastChange = watcher.lastChangeTime;
    if (!lastChange || autoSaved) return;

    const idleMs = Date.now() - lastChange;
    const idleThreshold = config.conversion.idleTimeoutMinutes * 60 * 1000;

    if (idleMs >= idleThreshold && watcher.trackCount >= 3) {
      autoSaved = true;
      await autoSaveTracklist(config.tracklist.tracklistFile, config.conversion.toConvertPath);
    }
  }, 60_000);

  // Reset auto-save flag when new tracks arrive
  watcher.on('trackChange', () => {
    autoSaved = false;
  });

  // Command registry
  const registry = new CommandRegistry(config.twitch.allowedUsers);
  registry.register(pingCommand);
  registry.register(currentCommand);
  registry.register(prevCommand);

  // Chat bot
  const bot = new TwitchChatBot(authProvider, config, registry, trackState);

  // Start everything
  await watcher.start();
  bot.connect();

  logger.info('Bot is running. Press Ctrl+C to stop.');

  // Graceful shutdown
  const shutdown = () => {
    logger.info('Shutting down...');
    clearInterval(idleCheckInterval);
    watcher.stop();
    bot.quit();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((err) => {
  console.error('Fatal error during startup:', err);
  process.exit(1);
});
