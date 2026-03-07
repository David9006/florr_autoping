import "dotenv/config";
import express from "express";
import {
    InteractionResponseType,
    InteractionType,
    verifyKeyMiddleware,
} from "discord-interactions";
import { fetchHitokoto } from "./utils.js";
import { toggleRift, turnOffRift, turnOnRift } from "./florr.ts";

const app = express();

app.post(
    "/interactions",
    verifyKeyMiddleware(process.env.PUBLIC_KEY),
    async function (req, res) {
        const { type, data, member, user } = req.body;

        if (type === InteractionType.PING) {
            return res.send({ type: InteractionResponseType.PONG });
        }

        // Handle slash command
        if (type === InteractionType.APPLICATION_COMMAND) {
            const { name, options } = data.options[0];

            if (name == "hitokoto") {
                const hitokoto = await fetchHitokoto();
                return res.send(hitokoto);
            }

            const user_id = (user ?? member.user).id;
            if (name == "rift") {
                const operation = options[0].name;
                if (operation == "on") {
                    turnOnRift(user_id);
                } else if (operation == "off") {
                    turnOffRift(user_id);
                } else if (operation == "toggle") {
                    toggleRift(user_id);
                }
            }
        }

        return res.status(400).json({ error: "Unknown interaction type" });
    },
);

app.listen(process.env.PORT, () => {
    console.log('Listening on port', process.env.PORT);
});
