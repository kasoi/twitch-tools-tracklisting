import { ChatClient } from '@twurple/chat';
import type { RefreshingAuthProvider } from '@twurple/auth';
import type { AppConfig } from '../config.js';
import type { TrackState } from '../commands/types.js';
import type { CommandRegistry } from './commandRegistry.js';
import { createLogger } from '../logger.js';

const logger = createLogger('Chat');

export class TwitchChatBot {
  private chatClient: ChatClient;

  constructor(
    authProvider: RefreshingAuthProvider,
    config: AppConfig,
    private registry: CommandRegistry,
    private trackState: TrackState,
  ) {
    this.chatClient = new ChatClient({
      authProvider,
      channels: config.twitch.channels,
      botLevel: 'none',
    });

    this.chatClient.onConnect(() => {
      logger.info('Connected to Twitch chat');
    });

    this.chatClient.onDisconnect((manually, reason) => {
      if (manually) {
        logger.info('Disconnected from Twitch chat');
      } else {
        logger.warn('Disconnected from Twitch chat:', reason?.message);
      }
    });

    this.chatClient.onAuthenticationSuccess(() => {
      logger.info('Authentication successful');
    });

    this.chatClient.onAuthenticationFailure((text, retryCount) => {
      logger.error(`Authentication failed (attempt ${retryCount}): ${text}`);
    });

    this.chatClient.onJoin((channel, user) => {
      logger.info(`Joined ${channel} as ${user}`);
    });

    this.chatClient.onMessage(async (channel, user, text) => {
      try {
        const ctx = {
          channel,
          user,
          message: text,
          say: (reply: string) => this.chatClient.say(channel, reply),
          trackState: this.trackState,
        };
        await this.registry.handleMessage(ctx);
      } catch (err) {
        logger.error('Unhandled error in message handler:', err);
      }
    });
  }

  connect(): void {
    this.chatClient.connect();
  }

  quit(): void {
    this.chatClient.quit();
  }
}
