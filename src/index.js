import "dotenv/config";
import express from "express";
import { Telegraf } from "telegraf";

const BOT_TOKEN = process.env.BOT_TOKEN;
const WEBHOOK_DOMAIN = process.env.WEBHOOK_DOMAIN; // contoh: https://xxxx.up.railway.app
const PORT = process.env.PORT || 3000;

if (!BOT_TOKEN) throw new Error("BOT_TOKEN belum diset");
if (!WEBHOOK_DOMAIN) throw new Error("WEBHOOK_DOMAIN belum diset (wajib https://...)");

const bot = new Telegraf(BOT_TOKEN);

bot.start(async (ctx) => {
  await ctx.reply("✅ Bot aktif via WEBHOOK (Railway).");
});

const app = express();
app.get("/", (req, res) => res.send("OK"));

const secretPath = `/telegraf/${BOT_TOKEN.slice(0, 12)}`;
app.use(bot.webhookCallback(secretPath));

app.listen(PORT, async () => {
  const url = `${WEBHOOK_DOMAIN}${secretPath}`;
  await bot.telegram.setWebhook(url, { drop_pending_updates: true });
  console.log("✅ Webhook set:", url);
});

process.on("unhandledRejection", (e) => console.error("unhandledRejection:", e));
process.on("uncaughtException", (e) => console.error("uncaughtException:", e));
