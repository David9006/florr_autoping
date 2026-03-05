import requests
from discord.ext import commands


@commands.command(name='hitokoto')
async def fetch_hitokoto(ctx: commands.Context) -> None:
    try:
        response = requests.get('https://v1.hitokoto.cn').json()
    except Exception as e:
        await ctx.send(f'Failed to get hitokoto. {e}')
        return

    author = response.get('from_who')
    source = response.get('from')
    hitokoto = response.get('hitokoto')

    if hitokoto is None:
        await ctx.send(f'Failed to get hitokoto.')
    elif author is None and source is None:
        await ctx.send(hitokoto)
    else:
        msg = hitokoto + '  ————' + (author if author is not None else '') + (f'《{source}》' if source is not None else '')
        await ctx.send(msg)
