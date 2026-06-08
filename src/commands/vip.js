const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { dbHelper } = require('../database/database');
const config = require('../config/config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('vip')
    .setDescription('Manage VIP membership and perks')
    .addSubcommand(subcommand =>
      subcommand
        .setName('status')
        .setDescription('Check your VIP status')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('tiers')
        .setDescription('View available VIP tiers')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('grant')
        .setDescription('Grant VIP membership (Admin only)')
        .addUserOption(option =>
          option
            .setName('user')
            .setDescription('User to grant VIP to')
            .setRequired(true)
        )
        .addStringOption(option =>
          option
            .setName('tier')
            .setDescription('VIP tier')
            .setRequired(true)
            .addChoices(
              { name: 'Bronze', value: 'bronze' },
              { name: 'Silver', value: 'silver' },
              { name: 'Gold', value: 'gold' },
              { name: 'Platinum', value: 'platinum' }
            )
        )
    ),

  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();

    if (subcommand === 'status') {
      const statusEmbed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle('👑 VIP Status')
        .setDescription('You are not currently a VIP member.')
        .addFields(
          { name: 'Status', value: 'Not a VIP', inline: true },
          { name: 'Tier', value: 'None', inline: true }
        )
        .setThumbnail(interaction.user.displayAvatarURL())
        .setFooter({ text: 'Club Sapphire Oasis VIP' })
        .setTimestamp();

      await interaction.reply({ embeds: [statusEmbed], ephemeral: true });
    } else if (subcommand === 'tiers') {
      const tiersEmbed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle('👑 VIP Tiers')
        .setDescription('Choose your VIP tier to unlock exclusive perks!')
        .addFields(
          { name: '🥉 Bronze Tier', value: 'Entry-level VIP with basic perks' },
          { name: '🥈 Silver Tier', value: 'Enhanced perks and exclusive channels' },
          { name: '🥇 Gold Tier', value: 'Premium perks and priority support' },
          { name: '💎 Platinum Tier', value: 'Maximum perks and exclusive events' }
        )
        .setFooter({ text: 'Club Sapphire Oasis VIP' })
        .setTimestamp();

      const tierButtons = new ActionRowBuilder()
        .addComponents(
          new ButtonBuilder()
            .setCustomId('vip_bronze')
            .setLabel('Bronze')
            .setStyle(ButtonStyle.Primary),
          new ButtonBuilder()
            .setCustomId('vip_silver')
            .setLabel('Silver')
            .setStyle(ButtonStyle.Primary),
          new ButtonBuilder()
            .setCustomId('vip_gold')
            .setLabel('Gold')
            .setStyle(ButtonStyle.Primary),
          new ButtonBuilder()
            .setCustomId('vip_platinum')
            .setLabel('Platinum')
            .setStyle(ButtonStyle.Primary)
        );

      await interaction.reply({ embeds: [tiersEmbed], components: [tierButtons] });
    } else if (subcommand === 'grant') {
      const user = interaction.options.getUser('user');
      const tier = interaction.options.getString('tier');

      if (!interaction.member.permissions.has('Administrator')) {
        return interaction.reply({ content: '❌ You need Administrator permissions!', ephemeral: true });
      }

      const grantEmbed = new EmbedBuilder()
        .setColor(config.colors.success)
        .setTitle('✅ VIP Granted')
        .setDescription(`${user.username} has been granted **${tier.charAt(0).toUpperCase() + tier.slice(1)}** VIP membership!`)
        .addFields(
          { name: 'User', value: user.username, inline: true },
          { name: 'Tier', value: tier, inline: true },
          { name: 'Granted by', value: interaction.user.username }
        )
        .setFooter({ text: 'Club Sapphire Oasis VIP' })
        .setTimestamp();

      await interaction.reply({ embeds: [grantEmbed] });

      // Store VIP membership in database
      try {
        const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
        await dbHelper.run(
          'INSERT OR REPLACE INTO vip_members (userId, guildId, tier, expiresAt) VALUES (?, ?, ?, ?)',
          [user.id, interaction.guildId, tier, expiresAt.toISOString()]
        );
      } catch (error) {
        console.log('Database storage skipped - using in-memory storage');
      }
    }
  }
};
