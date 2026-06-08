# Club Sapphire Oasis Discord Bot

A feature-rich Discord bot for the Club Sapphire Oasis community server.

## Features

- **Tickets** - Support ticket system for member inquiries
- **Applications** - Member application and screening system
- **Events** - Create and manage server events
- **Sapphires** - Currency/reward system for member engagement
- **VIP** - VIP membership and exclusive perks management

## Installation

1. Clone the repository:
```bash
git clone https://github.com/NocturneVeil2026/Club-Sapphire-Oasis.git
cd Club-Sapphire-Oasis
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file and add your bot credentials:
```
DISCORD_TOKEN=your_bot_token_here
GUILD_ID=your_guild_id_here
CLIENT_ID=your_client_id_here
```

4. Start the bot:
```bash
npm start
```

## Setup Instructions

1. Create a Discord Application at [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a bot user and copy the token
3. Enable required intents:
   - Message Content Intent
   - Guild Members Intent
4. Add the bot to your server using the OAuth2 URL generator
5. Set appropriate permissions (Administrator recommended for testing)

## Commands

- `/ticket` - Create a support ticket
- `/apply` - Submit a membership application
- `/event` - Create or manage server events
- `/sapphire` - Check or transfer Sapphire currency
- `/vip` - Manage VIP membership and perks

## Project Structure

```
src/
├── index.js              # Main bot file
├── commands/             # Command files
│   ├── ticket.js
│   ├── apply.js
│   ├── event.js
│   ├── sapphire.js
│   └── vip.js
├── events/               # Event handlers
│   ├── ready.js
│   └── interactionCreate.js
├── config/               # Configuration
│   └── config.js
└── database/             # Database utilities
    └── database.js
```

## License

Private - All rights reserved
