import { Client, GatewayIntentBits } from "discord.js";
import fetch from "node-fetch";

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
});

client.once("ready", () => {
  console.log(`✅ Bot logged in as ${client.user.tag}`);
});

async function announceTier(guild, username, tier) {
  let channel = guild.channels.cache.find(c => c.name === "mctiers-announcements");
  if (!channel) {
    channel = await guild.channels.create({ name: "mctiers-announcements", type: 0 });
  }
  channel.send(`🔥 **${username}** just reached **Tier ${tier}** in Rizo's Town!`);
}

client.on("messageCreate", async msg => {
  if (msg.content.startsWith("!tier")) {
    const tier = Math.floor(Math.random() * 5) + 1;
    await announceTier(msg.guild, msg.author.username, tier);

    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/leaderboard`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        discordId: msg.author.id,
        username: msg.author.username,
        tier,
        region: "AS"
      }),
    });
  }
});

client.login(process.env.BOT_TOKEN);