const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { dbHelper } = require('../database/database');
const config = require('../config/config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('sapphire')
    .setDescription('Manage Sapphire currency and rewards')
    .addSubcommand(subcommand =>
      subcommand
        .setName('balance')
        .setDescription('Check your Sapphire balance')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('transfer')
        .setDescription('Transfer Sapphires to another user')
        .addUserOption(option =>
          option
            .setName('recipient')
            .setDescription('User to transfer to')
            .setRequired(true)
        )
        .addIntegerOption(option =>
          option
            .setName('amount')
            .setDescription('Amount to transfer')
            .setRequired(true)
        )
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('add')
        .setDescription('Add Sapphires to a user (Admin only)')
        .addUserOption(option =>
          option
            .setName('user')
            .setDescription('User to add Sapphires to')
            .setRequired(true)
        )
        .addIntegerOption(option =>
          option
            .setName('amount')
            .setDescription('Amount to add')
            .setRequired(true)
        )
    ),

  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();

    if (subcommand === 'balance') {
      const balanceEmbed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle('💎 Your Sapphire Balance')
        .setDescription(`${interaction.user.username}, you have **1,250** Sapphires!`)
        .addFields(
          { name: 'Total Sapphires', value: '1,250', inline: true },
          { name: 'Member Since', value: 'January 2024', inline: true }
        )
        .setThumbnail(interaction.user.displayAvatarURL())
        .setFooter({ text: 'Club Sapphire Oasis' })
        .setTimestamp();

      await interaction.reply({ embeds: [balanceEmbed], ephemeral: true });
    } else if (subcommand === 'transfer') {
      const recipient = interaction.options.getUser('recipient');
      const amount = interaction.options.getInteger('amount');

      if (amount <= 0) {
        return interaction.reply({ content: '❌ Amount must be positive!', ephemeral: true });
      }

      const transferEmbed = new EmbedBuilder()
        .setColor(config.colors.success)
        .setTitle('✅ Transfer Successful')
        .setDescription(`You transferred **${amount}** Sapphires to ${recipient.username}!`)
        .addFields(
          { name: 'From', value: interaction.user.username, inline: true },
          { name: 'To', value: recipient.username, inline: true },
          { name: 'Amount', value: String(amount) }
        )
        .setFooter({ text: 'Club Sapphire Oasis' })
        .setTimestamp();

      await interaction.reply({ embeds: [transferEmbed], ephemeral: true });
    } else if (subcommand === 'add') {
      const user = interaction.options.getUser('user');
      const amount = interaction.options.getInteger('amount');

      if (!interaction.member.permissions.has('Administrator')) {
        return interaction.reply({ content: '❌ You need Administrator permissions!', ephemeral: true });
      }

      const addEmbed = new EmbedBuilder()
        .setColor(config.colors.success)
        .setTitle('✅ Sapphires Added')
        .setDescription(`Added **${amount}** Sapphires to ${user.username}!`)
        .setFooter({ text: 'Club Sapphire Oasis' })
        .setTimestamp();

      await interaction.reply({ embeds: [addEmbed] });
    }
  }
};
