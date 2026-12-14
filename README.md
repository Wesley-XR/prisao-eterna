# Prisão Eterna — RPG 2D

Jogo de ação 2D no navegador, feito para jogar na horizontal no celular.
Instalável (PWA) com aviso de nova versão dentro do jogo.

**Jogar:** https://wesley-xr.github.io/prisao-eterna/

## Como publicar uma versão nova

1. Suba o número da versão nos **dois** lugares, juntos:
   - `APP_VER` no `index.html` (ex.: `prisao-eterna-v2`)
   - `CACHE` no `sw.js` (o mesmo valor)
2. Faça commit na `main`. O GitHub Pages publica sozinho e quem já tem o
   jogo instalado vê o aviso "Nova versão" com o botão Atualizar.

O `index.html` é autossuficiente (sprites embutidos). Os ícones PNG
(`icon-192.png`/`icon-512.png`) são gerados a partir do cavaleiro; o
manifest usa o `icon.svg` equivalente.

## Créditos

- Cavaleiro **Fantasy Knight** por [aamatniekss](https://aamatniekss.itch.io/fantasy-knight-free-pixelart-animated-character) (itch.io)
- Inimigos por [LuizMelo](https://luizmelo.itch.io/monsters-creatures-fantasy-2) (itch.io)
- Mapa **Dark Dungeon** por [Raou](https://raou.itch.io/dark-dun) (itch.io)
