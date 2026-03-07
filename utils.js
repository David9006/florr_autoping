import {
    InteractionResponseFlags,
    InteractionResponseType,
    MessageComponentTypes,
} from "discord-interactions";

export async function fetchHitokoto() {
    /**
     * Fetches a random hitokoto (quote) from the hitokoto API.
     * @returns { Promise<string | null> } The formatted hitokoto or null if failed.
     */

    const response = await fetch('https://v1.hitokoto.cn');
    const { hitokoto, from, from_who, uuid } = await response.json();

    if (hitokoto == null)
        return "Failed to retrieve Hitokoto :(";
    else {
        let msg = `[${hitokoto}](https://hitokoto.cn?uuid=${uuid})`;

        if (from == null && from_who == null) {
            return msg;
        }

        msg += " ——";
        if (from != null) {
            msg += `《${from}》`;
        }
        if (from_who != null) {
            msg += from_who;
        }

        return msg;
    }
}
