import 'dotenv/config';
import path from 'node:path';

export interface AppConfig {
  twitch: {
    clientId: string;
    clientSecret: string;
    oauthRedirectUri: string;
    channels: string[];
    botUsername: string;
    allowedUsers: string[];
  };
  tracklist: {
    historyPath: string;
    tracklistFile: string;
  };
  output: {
    directory: string;
    currentFile: string;
    previousFile: string;
    exportFile: string;
  };
  auth: {
    tokenFilePath: string;
    port: number;
    scopes: string[];
  };
  conversion: {
    idleTimeoutMinutes: number;
    toConvertPath: string;
  };
}

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function loadConfig(): AppConfig {
  const outputDir = process.env['OUTPUT_DIR'] || './output';
  const redirectUri = requireEnv('TWITCH_OAUTH_REDIRECT_URI');
  const port = new URL(redirectUri).port;

  return {
    twitch: {
      clientId: requireEnv('TWITCH_CLIENT_ID'),
      clientSecret: requireEnv('TWITCH_CLIENT_SECRET'),
      oauthRedirectUri: redirectUri,
      channels: requireEnv('TWITCH_CHANNELS').split(',').map(c => c.trim()),
      botUsername: requireEnv('TWITCH_BOT_USERNAME'),
      allowedUsers: (process.env['TWITCH_ALLOWED_USERS'] || '')
        .split(',')
        .map(u => u.trim().toLowerCase())
        .filter(Boolean),
    },
    tracklist: {
      historyPath: requireEnv('VDJ_HISTORY_PATH'),
      tracklistFile: path.join(requireEnv('VDJ_HISTORY_PATH'), 'tracklist.txt'),
    },
    output: {
      directory: outputDir,
      currentFile: path.join(outputDir, 'current.txt'),
      previousFile: path.join(outputDir, 'previous.txt'),
      exportFile: path.join(outputDir, 'tracklist_export.txt'),
    },
    auth: {
      tokenFilePath: process.env['TOKEN_FILE_PATH'] || './tokens.json',
      port: port ? parseInt(port, 10) : 3006,
      scopes: ['chat:read', 'chat:edit'],
    },
    conversion: {
      idleTimeoutMinutes: parseInt(process.env['IDLE_TIMEOUT_MINUTES'] || '10', 10),
      toConvertPath: './toconvert.txt',
    },
  };
}
