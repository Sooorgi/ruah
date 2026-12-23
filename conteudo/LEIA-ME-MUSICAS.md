# Como editar a aba Música

Tudo fica em `conteudo/musicas.json`. Não precisa mexer no `index.html`.

## Link do Spotify do grupo
Em `"spotify"`, cole o endereço da playlist em `"link"` (por exemplo `https://open.spotify.com/playlist/...`). Enquanto estiver vazio, o site mostra "Em breve".

## Uma música
Cada música é um bloco dentro de `"musicas"`:

- `titulo`: nome da música.
- `artista`: quem canta ou o autor (para canto gregoriano, o autor do hino ou "Antífona da tradição da Igreja").
- `tipo`: `atual` (católica atual) ou `gregoriano`. Para criar outro tipo, acrescente em `"tipos"` (por exemplo `"mariana": "Mariana"`) e, se quiser, uma versão curta em `"tipos_curtos"`, e use o mesmo nome aqui.
- `momento`: quando ouvir ou cantar (Antes de rezar, Adoração, Louvor, Fim do terço, Maria...).
- `capa`: endereço da imagem da capa do álbum (opcional). Sem ela, aparece um quadrado preto com uma nota dourada.
- `link`: Spotify ou YouTube da música. É o botão de play ao lado de cada música.
- `provisoria`: `true` mostra o aviso "Exemplo provisório". Apague a linha (ou use `false`) quando a música estiver confirmada.

Atenção às vírgulas entre os blocos e às aspas. Se o site mostrar "Não foi possível carregar a lista", o arquivo está com algum erro de vírgula ou aspas.
