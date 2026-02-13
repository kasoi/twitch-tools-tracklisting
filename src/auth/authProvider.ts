import { RefreshingAuthProvider, exchangeCode } from '@twurple/auth';
import type { AccessToken } from '@twurple/auth';
import fs from 'node:fs/promises';
import type { AppConfig } from '../config.js';
import { createLogger } from '../logger.js';
import { waitForAuthCode } from './oauthServer.js';

const logger = createLogger('Auth');

async function loadSavedToken(tokenPath: string): Promise<AccessToken | null> {
  try {
    const data = await fs.readFile(tokenPath, 'utf-8');
    const token = JSON.parse(data) as AccessToken;
    if (token.accessToken && token.refreshToken) {
      logger.info('Loaded saved token from file');
      return token;
    }
    logger.warn('Saved token file is incomplete, will re-authorize');
    return null;
  } catch {
    return null;
  }
}

async function saveToken(tokenPath: string, token: AccessToken): Promise<void> {
  try {
    await fs.writeFile(tokenPath, JSON.stringify(token, null, 2), 'utf-8');
    logger.info('Token saved to file');
  } catch (err) {
    logger.error('Failed to save token file', err);
  }
}

export async function createAuthProvider(config: AppConfig): Promise<RefreshingAuthProvider> {
  const authProvider = new RefreshingAuthProvider({
    clientId: config.twitch.clientId,
    clientSecret: config.twitch.clientSecret,
    redirectUri: config.twitch.oauthRedirectUri,
  });

  authProvider.onRefresh(async (_userId: string, newToken: AccessToken) => {
    logger.info('Token refreshed, saving...');
    await saveToken(config.auth.tokenFilePath, newToken);
  });

  authProvider.onRefreshFailure((_userId: string, error: Error) => {
    logger.error('Token refresh failed. You may need to re-authorize.', error.message);
  });

  let tokenData = await loadSavedToken(config.auth.tokenFilePath);

  if (!tokenData) {
    logger.info('No saved token found, starting OAuth flow...');
    const code = await waitForAuthCode(config);
    tokenData = await exchangeCode(
      config.twitch.clientId,
      config.twitch.clientSecret,
      code,
      config.twitch.oauthRedirectUri,
    );
    await saveToken(config.auth.tokenFilePath, tokenData);
  }

  await authProvider.addUserForToken(tokenData, ['chat']);

  logger.info('Auth provider ready');
  return authProvider;
}
