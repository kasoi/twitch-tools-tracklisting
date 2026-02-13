# Twitch Tools Tracklisting

Twitch chat bot for DJs streaming with VirtualDJ. Monitors your tracklist in real-time, displays current/previous tracks in OBS, responds to chat commands, and exports tracklists with timestamps for platforms like SoundCloud or YouTube.

## Features

- **Live track monitoring** — watches VirtualDJ's `tracklist.txt` for changes via file watching (no polling)
- **OBS integration** — writes `current.txt` and `previous.txt` files for OBS text sources
- **Chat commands** — responds to `!current`, `!track`, `!prev`, `!ping` in Twitch chat
- **Multi-channel** — joins multiple Twitch channels simultaneously
- **Audio metadata** — reads MP3/FLAC/WAV tags for clean "Artist - Title" display, falls back to filename
- **Tracklist export** — converts VirtualDJ timestamps to relative timestamps (handles midnight crossover)
- **Permission system** — commands can be restricted to allowed users or broadcaster only
- **Error resilient** — never crashes on bad commands, corrupted files, or permission issues

## Requirements

- [Node.js](https://nodejs.org/) v18+
- A [Twitch application](https://dev.twitch.tv/console/apps) with Client ID and Client Secret
- VirtualDJ (for tracklist monitoring)

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/twitch-tools-tracklisting.git
   cd twitch-tools-tracklisting
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```

4. Configure `.env`:
   ```env
   TWITCH_CLIENT_ID=your_client_id
   TWITCH_CLIENT_SECRET=your_client_secret
   TWITCH_OAUTH_REDIRECT_URI=http://localhost:3006/auth/callback
   TWITCH_CHANNELS=your_channel
   TWITCH_BOT_USERNAME=your_bot_username
   TWITCH_ALLOWED_USERS=user1,user2
   VDJ_HISTORY_PATH=C:\Users\YourUser\AppData\Local\VirtualDJ\History
   ```

## Usage

### Start the bot

```bash
npm run dev
```

On first run, the bot will print a Twitch authorization URL. Open it in your browser to grant permissions. The token is saved to `tokens.json` and reused on subsequent runs.

### Chat commands

| Command | Description | Permission |
|---------|-------------|------------|
| `!current` / `!track` | Show the currently playing track | Everyone |
| `!prev` | Show the previously played track | Everyone |
| `!ping` | Check if the bot is alive | Everyone |

### Export tracklist

After a DJ session, the bot auto-saves the tracklist to `toconvert.txt` when no new tracks are detected for 10 minutes. You can also copy `tracklist.txt` manually.

1. Edit `toconvert.txt` to remove any test tracks from the beginning
2. Run the converter:
   ```bash
   npm run tracklist-convert
   ```
3. Find the result in `output/tracklist_export.txt`

The converter transforms VirtualDJ timestamps into relative set timestamps with a 50-second offset per track (to ensure clicking a timestamp plays the correct track, not the previous one). Handles sessions that cross midnight.

**Example output:**
```
00:00:00 Jabu/Rakhi Singh/Sebastian Gainsborough - All Night
00:03:50 Maarja Nuut/Ruum - Une meeles
00:08:50 Enji - Ulbar
```

### OBS setup

Add **Text (GDI+)** sources in OBS and enable "Read from file", pointing to:
- `output/current.txt` — currently playing track
- `output/previous.txt` — previously played track

These files update automatically when a new track is detected.

## All npm scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the bot in development mode |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled build |
| `npm run tracklist-convert` | Convert `toconvert.txt` to timestamped tracklist |

## Project structure

```
src/
├── index.ts              # Entry point
├── config.ts             # Environment config
├── logger.ts             # Console logger
├── convert.ts            # Tracklist conversion CLI
├── auth/
│   ├── authProvider.ts   # Twitch OAuth token management
│   └── oauthServer.ts    # OAuth callback server
├── chat/
│   ├── chatBot.ts        # Twitch chat client
│   └── commandRegistry.ts # Command dispatch
├── commands/
│   ├── types.ts          # Command interface
│   ├── ping.ts           # !ping
│   ├── current.ts        # !current / !track
│   └── prev.ts           # !prev
├── tracklist/
│   ├── tracklistWatcher.ts    # File watcher
│   ├── trackParser.ts         # Tracklist line parser
│   ├── metadataReader.ts      # Audio tag reader
│   └── tracklistConverter.ts  # Timestamp converter
└── output/
    └── obsWriter.ts      # OBS file writer
```

## Adding custom commands

Create a new file in `src/commands/`:

```typescript
import type { Command } from './types.js';

export const myCommand: Command = {
  names: ['mycommand'],
  description: 'Does something cool',
  permission: 'everyone', // or 'allowed_users' or 'broadcaster'
  execute: async (ctx) => {
    await ctx.say('Hello from my command!');
  },
};
```

Then register it in `src/index.ts`:

```typescript
import { myCommand } from './commands/myCommand.js';
// ...
registry.register(myCommand);
```

## License

UNLICENSED
