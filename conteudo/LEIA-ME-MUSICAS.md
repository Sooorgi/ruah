# Como editar a aba Música

Tudo fica em `conteudo/musicas.json`. Não precisa mexer no `index.html`.

## Spotify do grupo
Em `"spotify"`, `"link"` é o perfil (ou uma playlist) do grupo no Spotify. Vazio mostra "Em breve".

## Playlists dos encontros
Cada playlist é um bloco dentro de `"playlists"`, na ordem em que aparece:

- `titulo`: nome da playlist.
- `ano`: ano do encontro (ex.: `"2026"`). Vazio se não tiver. O quadrado da capa mostra os dois últimos dígitos.
- `link`: endereço da playlist no Spotify (`https://open.spotify.com/playlist/...`). É o botão de play.
- `capa`: endereço da imagem da capa (opcional). Sem ela, aparece o quadrado preto com o ano em dourado.

Atenção às vírgulas entre os blocos e às aspas. Se o site mostrar "Não foi possível carregar a lista", o arquivo está com algum erro.
