import type { Command } from './types.js';

export const pingCommand: Command = {
  names: ['ping'],
  description: 'Check if the bot is alive',
  permission: 'everyone',
  execute: async (ctx) => {
    await ctx.say('Pong!');
  },
};
