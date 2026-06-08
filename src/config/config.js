module.exports = {
  // Bot configuration
  bot: {
    status: 'online',
    activity: {
      name: 'Club Sapphire Oasis',
      type: 'WATCHING'
    }
  },

  // Command configuration
  commands: {
    ticket: {
      name: 'ticket',
      description: 'Create a support ticket'
    },
    apply: {
      name: 'apply',
      description: 'Submit a membership application'
    },
    event: {
      name: 'event',
      description: 'Create or manage server events'
    },
    sapphire: {
      name: 'sapphire',
      description: 'Check or transfer Sapphire currency'
    },
    vip: {
      name: 'vip',
      description: 'Manage VIP membership and perks'
    }
  },

  // Color scheme
  colors: {
    primary: 0x00BFFF,    // Deep Sky Blue
    success: 0x00FF00,    // Green
    error: 0xFF0000,      // Red
    warning: 0xFFA500     // Orange
  }
};
