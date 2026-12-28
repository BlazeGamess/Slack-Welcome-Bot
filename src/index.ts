import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
        await say(`*Everyone welcome* <@${event.user}> *to the ego!* :yayayayayay:\nJoin <#C0CUD3BJVA7> to automatically join some of the channels I own!\n_COME HERE_ <@U0CHHD6UW6N>_!_ :yay-boykisser:`);
        }
    });

       app.event('member_left_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
        await say(`*Everyone farewell* <@${event.user}> *from the ego!* :oh-no-2:\n_Come back :beg:, <@U0CHHD6UW6N> misses you!_`);
        }
    });

    app.message(/(?:luv|love|Luv|Love|Andrew|andrew) (?:Andrew|andrew|luv|love|Love|Luv)/i, async ({ message, say }) => {
        if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share'
        ) {
        await say(`luv u too <@${message.user}> :8bit-heart:`);
    } });

    app.message('<@U0D0CHWBUHG>', async ({ message, say }) => {
        if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share'
        ) {
        await say(`*Hello <@${message.user}>!* I am <[Andrew](https://hackclub.slack.com/team/U0CHHD6UW6N)>'s bot for <#C0CUD3BJVA7>! I can welcome users to the channel and more!`);
    } });

    app.command('/andrew', async ({ command, ack, respond }) => {
        await ack();
        await respond(`Hello! I'm Andrew (<@U0CHHD6UW6N>)!\nYou can DM me for literally anything :yay:\n(ps: you should join <#C0CJG2T9PQD> and <#C0CUD3BJVA7> :hehe:)`);
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();