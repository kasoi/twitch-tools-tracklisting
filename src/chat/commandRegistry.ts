import type { Command, CommandContext } from '../commands/types.js';
import { createLogger } from '../logger.js';

const logger = createLogger('Commands');

export class CommandRegistry {
  private commands = new Map<string, Command>();
  private allowedUsers: Set<string>;

  constructor(allowedUsers: string[]) {
    this.allowedUsers = new Set(allowedUsers.map(u => u.toLowerCase()));
  }

  register(command: Command): void {
    for (const name of command.names) {
      this.commands.set(name.toLowerCase(), command);
    }
    logger.info(`Registered command: !${command.names.join(', !')}`);
  }

  async handleMessage(ctx: CommandContext): Promise<void> {
    if (!ctx.message.startsWith('!')) return;

    const parts = ctx.message.slice(1).split(/\s+/);
    const commandName = parts[0]?.toLowerCase();
    if (!commandName) return;

    const command = this.commands.get(commandName);
    if (!command) return;

    if (!this.checkPermission(command, ctx)) {
      return;
    }

    try {
      await command.execute(ctx);
    } catch (err) {
      logger.error(`Error executing !${commandName}:`, err);
      try {
        await ctx.say('Something went wrong processing that command.');
      } catch {
        logger.error('Failed to send error message to chat');
      }
    }
  }

  private checkPermission(command: Command, ctx: CommandContext): boolean {
    switch (command.permission) {
      case 'everyone':
        return true;
      case 'allowed_users':
        return this.allowedUsers.has(ctx.user.toLowerCase());
      case 'broadcaster': {
        const channelName = ctx.channel.replace('#', '').toLowerCase();
        return ctx.user.toLowerCase() === channelName;
      }
    }
  }
}
