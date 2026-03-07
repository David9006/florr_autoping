import "dotenv/config";

const url = `https://discord.com/api/v10/applications/${process.env.APP_ID}/guilds/${process.env.GUILD_ID}/commands`;
const command = {
    name: "ping",
    description: "About Florr Autoping",
    options: [
        {
            name: "hitokoto",
            type: 1,
            description: "Fetch Hitokoto"
        },
        {
            name: "rift",
            type: 2,
            description: "Controls rift notify",
            options: [
                {
                    name: "on",
                    type: 1,
                    description: "Turn on rift notify"
                },
                {
                    name: "off",
                    type: 1,
                    description: "Turn off rift notify"
                },
                {
                    name: "toggle",
                    type: 1,
                    description: "Toggle rift notify"
                }
            ]
        }
    ]
};
const headers = {
    Authorization: `Bot ${process.env.BOT_TOKEN}`,
    'Content-Type': 'application/json; charset=UTF-8',
    'User-Agent': 'DiscordBot (https://github.com/discord/discord-example-app, 1.0.0)'
}

// Use fetch to make requests
const res = await fetch(url, {
    method: 'POST',
    headers: headers,
    body: JSON.stringify(command)
});

if (!res.ok) {
    const data = await res.json();
    console.log(res.status);
    throw new Error(JSON.stringify(data));
}
