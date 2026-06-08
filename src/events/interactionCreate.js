const { InteractionType } = require('discord.js');

module.exports = {
  name: 'interactionCreate',
  async execute(interaction) {
    // Handle slash commands
    if (interaction.isChatInputCommand()) {
      console.log(`[COMMAND] ${interaction.user.tag} used /${interaction.commandName} in ${interaction.guild.name}`);
    }

    // Handle button clicks
    if (interaction.isButton()) {
      console.log(`[BUTTON] ${interaction.user.tag} clicked button: ${interaction.customId}`);
    }

    // Handle select menus
    if (interaction.isStringSelectMenu()) {
      console.log(`[SELECT] ${interaction.user.tag} selected: ${interaction.values.join(', ')}`);
    }
  }
};
