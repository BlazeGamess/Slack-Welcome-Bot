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
        await say(`Everyone welcome <@${event.user}> to the ego! join <#C0CUD3BJVA76> to automatically join some channels I own! *COME HERE <@U0CHHD6UW6N>!* :yay-boykisser:`);
        }
    });
    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();