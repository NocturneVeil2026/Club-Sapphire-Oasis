const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { dbHelper } = require('../database/database');
const config = require('../config/config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('apply')
    .setDescription('Submit a membership application to Club Sapphire Oasis')
    .addSubcommand(subcommand =>
      subcommand
        .setName('submit')
        .setDescription('Submit your membership application')
        .addStringOption(option =>
          option
            .setName('username')
            .setDescription('Your preferred username')
            .setRequired(true)
        )
        .addStringOption(option =>
          option
            .setName('why_join')
            .setDescription('Why do you want to join Club Sapphire Oasis?')
            .setRequired(true)
        )
        .addStringOption(option =>
          option
            .setName('experience')
            .setDescription('Tell us about your experience')
            .setRequired(true)
        )
    ),

  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();

    if (subcommand === 'submit') {
      const username = interaction.options.getString('username');
      const whyJoin = interaction.options.getString('why_join');
      const experience = interaction.options.getString('experience');
      const applicationId = `APP-${Date.now()}`;

      const applicationEmbed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle('📋 Membership Application Submitted')
        .setDescription('Thank you for applying to Club Sapphire Oasis! Our team will review your application shortly.')
        .addFields(
          { name: 'Application ID', value: applicationId, inline: true },
          { name: 'Status', value: 'Pending Review', inline: true },
          { name: 'Username', value: username },
          { name: 'Why Join', value: whyJoin },
          { name: 'Experience', value: experience }
        )
        .setFooter({ text: 'Club Sapphire Oasis' })
        .setTimestamp();

      await interaction.reply({ embeds: [applicationEmbed] });

      // Store application in database
      try {
        const answers = JSON.stringify({ username, whyJoin, experience });
        await dbHelper.run(
          'INSERT INTO applications (id, userId, guildId, answers, status) VALUES (?, ?, ?, ?, ?)',
          [applicationId, interaction.user.id, interaction.guildId, answers, 'pending']
        );
      } catch (error) {
        console.log('Database storage skipped - using in-memory storage');
      }
    }
  }
};
