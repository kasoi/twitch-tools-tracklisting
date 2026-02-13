export type PermissionLevel = 'everyone' | 'allowed_users' | 'broadcaster';

export interface TrackState {
  current: string | null;
  previous: string | null;
}

export interface CommandContext {
  channel: string;
  user: string;
  message: string;
  say: (text: string) => Promise<void>;
  trackState: TrackState;
}

export interface Command {
  names: string[];
  description: string;
  permission: PermissionLevel;
  execute: (ctx: CommandContext) => Promise<void>;
}
