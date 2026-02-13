import type { Command } from './types.js';

export const prevCommand: Command = {
  names: ['prev'],
  description: 'Show the previously played track',
  permission: 'everyone',
  execute: async (ctx) => {
    if (ctx.trackState.previous) {
      await ctx.say(`Previous track: ${ctx.trackState.previous}`);
    } else {
      await ctx.say('No previous track information available.');
    }
  },
};
