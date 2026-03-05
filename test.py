import requests

response = requests.get('https://v1.hitokoto.cn').json()
print(response)
print(f"{response['hitokoto']}  ——{response['from_who']}")
