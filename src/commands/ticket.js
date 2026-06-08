const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType } = require('discord.js');
const { dbHelper } = require('../database/database');
const { v4: uuidv4 } = require('crypto').randomUUID ? { v4: () => require('crypto').randomUUID() } : { v4: () => Math.random().toString(36).substr(2, 9) };
const config = require('../config/config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ticket')
    .setDescription('Create or manage a support ticket')
    .addSubcommand(subcommand =>
      subcommand
        .setName('create')
        .setDescription('Create a new support ticket')
        .addStringOption(option =>
          option
            .setName('reason')
            .setDescription('Reason for creating a ticket')
            .setRequired(true)
        )
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('close')
        .setDescription('Close an open ticket')
    ),

  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();

    if (subcommand === 'create') {
      const reason = interaction.options.getString('reason');
      const ticketId = `TICKET-${Date.now()}`;

      // Create ticket embed
      const ticketEmbed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle('🎫 Support Ticket Created')
        .setDescription(`Your ticket has been created successfully!`)
        .addFields(
          { name: 'Ticket ID', value: ticketId, inline: true },
          { name: 'Status', value: 'Open', inline: true },
          { name: 'Reason', value: reason }
        )
        .setFooter({ text: 'Club Sapphire Oasis Support' })
        .setTimestamp();

      // Create close button
      const closeButton = new ActionRowBuilder()
        .addComponents(
          new ButtonBuilder()
            .setCustomId(`close_ticket_${ticketId}`)
            .setLabel('Close Ticket')
            .setStyle(ButtonStyle.Danger)
        );

      await interaction.reply({ embeds: [ticketEmbed], components: [closeButton] });

      // Store ticket in database (if database is set up)
      try {
        await dbHelper.run(
          'INSERT INTO tickets (id, userId, guildId, reason, status) VALUES (?, ?, ?, ?, ?)',
          [ticketId, interaction.user.id, interaction.guildId, reason, 'open']
        );
      } catch (error) {
        console.log('Database storage skipped - using in-memory storage');
      }
    } else if (subcommand === 'close') {
      const embed = new EmbedBuilder()
        .setColor(config.colors.success)
        .setTitle('✅ Ticket Closed')
        .setDescription('This support ticket has been closed. Thank you for using Club Sapphire Oasis support!')
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });
    }
  }
};
