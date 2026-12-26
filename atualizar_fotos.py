import json
import time
import requests

arquivo = "/Users/djthee/Documents/dev/projetinhos-glow-up/spotify-da-thee/api-artists/artists.json"

with open(arquivo, "r", encoding="utf-8") as f:
  data = json.load(f)

for artist in data["artists"]:
  if "ui-avatars.com" in artist["urlImg"]:
    name = artist["name"]
    try:
      res = requests.get(
          "https://api.deezer.com/search/artist",
          params={"q": name},
          timeout=10,
      )
      results = res.json().get("data", [])
      if results:
        artist["urlImg"] = results[0]["picture_big"]
        print(f"OK: {name}")
      else:
        print(f"Não encontrado: {name}")
    except Exception as e:
      print(f"Erro em {name}: {e}")
    time.sleep(0.1)

with open(arquivo, "w", encoding="utf-8") as f:
  json.dump(data, f, ensure_ascii=False, indent=2)

print("Concluído!")