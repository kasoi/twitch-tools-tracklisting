import express from 'express';
import type { Server } from 'node:http';
import type { AppConfig } from '../config.js';
import { createLogger } from '../logger.js';

const logger = createLogger('OAuth');

export function buildAuthUrl(config: AppConfig): string {
  const params = new URLSearchParams({
    client_id: config.twitch.clientId,
    redirect_uri: config.twitch.oauthRedirectUri,
    response_type: 'code',
    scope: config.auth.scopes.join(' '),
  });
  return `https://id.twitch.tv/oauth2/authorize?${params.toString()}`;
}

export async function waitForAuthCode(config: AppConfig): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const app = express();
    let server: Server;

    const timeout = setTimeout(() => {
      server?.close();
      reject(new Error('OAuth flow timed out after 5 minutes. Please restart and try again.'));
    }, 5 * 60 * 1000);

    app.get('/auth/callback', (req, res) => {
      const code = req.query['code'] as string | undefined;
      const error = req.query['error'] as string | undefined;

      if (error) {
        res.status(400).send(`Authorization failed: ${error}. You can close this window.`);
        clearTimeout(timeout);
        server?.close();
        reject(new Error(`OAuth authorization denied: ${error}`));
        return;
      }

      if (!code) {
        res.status(400).send('No authorization code received. You can close this window.');
        clearTimeout(timeout);
        server?.close();
        reject(new Error('No authorization code received in callback'));
        return;
      }

      res.send('Authorization successful! You can close this window and return to the bot.');
      clearTimeout(timeout);
      server?.close();
      resolve(code);
    });

    server = app.listen(config.auth.port, () => {
      const authUrl = buildAuthUrl(config);
      logger.info('');
      logger.info('=== Twitch Authorization Required ===');
      logger.info(`Open this URL in your browser to authorize the bot:`);
      logger.info(authUrl);
      logger.info('=====================================');
      logger.info('');
    });

    server.on('error', (err) => {
      clearTimeout(timeout);
      reject(new Error(`Failed to start OAuth server on port ${config.auth.port}: ${err.message}`));
    });
  });
}
