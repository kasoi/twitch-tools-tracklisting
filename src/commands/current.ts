import type { Command } from './types.js';

export const currentCommand: Command = {
  names: ['current', 'track'],
  description: 'Show the currently playing track',
  permission: 'everyone',
  execute: async (ctx) => {
    if (ctx.trackState.current) {
      await ctx.say(`Now playing: ${ctx.trackState.current}`);
    } else {
      await ctx.say('No track information available.');
    }
  },
};
