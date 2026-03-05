import logging
import os

import dotenv
from discord import Intents
from discord.ext import commands

from bot import cmd


def main() -> None:
    dotenv.load_dotenv()

    handler = logging.FileHandler(filename='discord.log',
                                  encoding='utf-8',
                                  mode='w')
    handler.setFormatter(
        logging.Formatter(
            '[%(asctime)s] [%(levelname)s] [%(name)s]: %(message)s',
            datefmt='%Y-%m-%d %H:%M'))

    bot = commands.Bot(command_prefix='/', intents=Intents.all())
    bot.add_command(cmd.fetch_hitokoto)

    token = os.getenv('BOT_TOKEN')
    if token is not None:
        bot.run(token, log_handler=handler)
    else:
        print('Missing bot token')


if __name__ == '__main__':
    main()
