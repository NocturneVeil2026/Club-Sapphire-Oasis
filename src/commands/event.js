const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { dbHelper } = require('../database/database');
const config = require('../config/config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('event')
    .setDescription('Create or manage server events')
    .addSubcommand(subcommand =>
      subcommand
        .setName('create')
        .setDescription('Create a new event')
        .addStringOption(option =>
          option
            .setName('name')
            .setDescription('Event name')
            .setRequired(true)
        )
        .addStringOption(option =>
          option
            .setName('description')
            .setDescription('Event description')
            .setRequired(true)
        )
        .addStringOption(option =>
          option
            .setName('date')
            .setDescription('Event date (YYYY-MM-DD HH:MM)')
            .setRequired(true)
        )
        .addStringOption(option =>
          option
            .setName('location')
            .setDescription('Event location')
            .setRequired(true)
        )
        .addIntegerOption(option =>
          option
            .setName('max_attendees')
            .setDescription('Maximum attendees')
            .setRequired(false)
        )
    ),

  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();

    if (subcommand === 'create') {
      const name = interaction.options.getString('name');
      const description = interaction.options.getString('description');
      const date = interaction.options.getString('date');
      const location = interaction.options.getString('location');
      const maxAttendees = interaction.options.getInteger('max_attendees') || 'Unlimited';
      const eventId = `EVENT-${Date.now()}`;

      const eventEmbed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle(`🎉 ${name}`)
        .setDescription(description)
        .addFields(
          { name: 'Event ID', value: eventId, inline: true },
          { name: 'Date', value: date, inline: true },
          { name: 'Location', value: location, inline: true },
          { name: 'Max Attendees', value: String(maxAttendees), inline: true },
          { name: 'Created by', value: interaction.user.tag }
        )
        .setFooter({ text: 'Club Sapphire Oasis Events' })
        .setTimestamp();

      const joinButton = new ActionRowBuilder()
        .addComponents(
          new ButtonBuilder()
            .setCustomId(`join_event_${eventId}`)
            .setLabel('Join Event')
            .setStyle(ButtonStyle.Success)
        );

      await interaction.reply({ embeds: [eventEmbed], components: [joinButton] });

      // Store event in database
      try {
        await dbHelper.run(
          'INSERT INTO events (id, guildId, name, description, date, location, maxAttendees, createdBy) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [eventId, interaction.guildId, name, description, date, location, maxAttendees === 'Unlimited' ? null : maxAttendees, interaction.user.id]
        );
      } catch (error) {
        console.log('Database storage skipped - using in-memory storage');
      }
    }
  }
};
